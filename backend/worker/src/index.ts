
export interface Env {
  TELEGRAM_BOT_TOKEN: string;
  TELEGRAM_CHAT_ID: string;
  ALLOWED_ORIGINS?: string;
  ENVIRONMENT?: string;
  ENABLE_AI_DIAGNOSTICS?: string;
  GEMINI_API_KEY?: string;
  RATE_LIMIT_REQUESTS?: string;
  RATE_LIMIT_WINDOW_SECONDS?: string;
  MAX_BODY_BYTES?: string;
}

type Report = {
  refId?: string; appName?: string; appUrl?: string; message?: string;
  category?: string; severity?: string; status?: number | null; stack?: string | null;
  source?: string | null; component?: string | null; browser?: string; os?: string;
  device?: string; viewport?: string; page?: string; timestamp?: string; timestampIST?: string;
  comment?: string; deployment?: string; repo?: string; userAgent?: string;
};

const json = (data: unknown, status = 200, origin = '*') =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': origin,
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'Content-Type',
      'access-control-max-age': '86400',
      'vary': 'Origin',
    },
  });

function pickOrigin(req: Request, env: Env) {
  const origin = req.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!origin) return allowed[0] || '*';
  return allowed.includes(origin) ? origin : '';
}

function clean(v: unknown, max = 800) {
  const s = String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
  // redact obvious secrets/tokens
  const redacted = s
    .replace(/(Bearer\s+)[A-Za-z0-9._-]+/gi, '$1[REDACTED]')
    .replace(/(AIza[0-9A-Za-z\-_]{10,})/g, '[REDACTED_KEY]')
    .replace(/([A-Za-z0-9_]{20,}\.[A-Za-z0-9_\-]{20,}\.[A-Za-z0-9_\-]{20,})/g, '[REDACTED_TOKEN]');
  return redacted.length > max ? redacted.slice(0, max) + '…' : redacted;
}

function isValidUrl(u: string) {
  try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:'; } catch { return false; }
}

// naive in-memory rate limit (best-effort per isolate)
const hits = new Map<string, {count:number, reset:number}>();
function rateLimit(ip: string, limit: number, windowSec: number) {
  const now = Date.now();
  const cur = hits.get(ip);
  if (!cur || cur.reset < now) { hits.set(ip, {count:1, reset: now + windowSec*1000}); return true; }
  if (cur.count >= limit) return false;
  cur.count++; return true;
}

function ruleBasedDiagnosis(r: Report) {
  const msg = (r.message || '').toLowerCase();
  const status = r.status || 0;
  let cause = 'Unknown. Insufficient diagnostic detail.';
  let fix = 'Check browser console, network tab, and the affected deployment logs.';
  if (status === 404) { cause = 'Resource or route not found.'; fix = 'Verify the deployed URL/path and GitHub Pages base path.'; }
  else if (status === 503 || status >= 500) { cause = 'Upstream service or deployment returned a server error.'; fix = 'Check service availability, endpoint health, and server logs; retry with backoff.'; }
  else if (msg.includes('timeout') || msg.includes('timed out')) { cause = 'The app or an upstream dependency did not respond in time.'; fix = 'Check network latency, service health, and timeout settings; retry.'; }
  else if (msg.includes('failed to fetch') || msg.includes('network') || msg.includes('offline')) { cause = 'Network failure or blocked request.'; fix = 'Verify connectivity, CORS/allowed origins, DNS, and endpoint availability.'; }
  else if (msg.includes('apps script') || msg.includes('sheet')) { cause = 'Google Sheets/Apps Script integration failure or misconfiguration.'; fix = 'Verify Apps Script deployment URL, permissions, quota, and response format.'; }
  else if (msg.includes('embed') || msg.includes('frame')) { cause = 'Browser embedding restriction or frame load issue.'; fix = 'Confirm frame-ancestors/CSP and use the direct-link fallback.'; }
  return { cause, fix, confidence: 'low (rule-based)' };
}

async function geminiDiagnosis(env: Env, r: Report) {
  if (env.ENABLE_AI_DIAGNOSTICS !== 'true' || !env.GEMINI_API_KEY) return null;
  const prompt = {
    contents: [{ role: 'user', parts: [{ text:
`You are a software incident triage assistant. Analyze ONLY the sanitized JSON and return STRICT JSON with keys: category, probableRootCause, suggestedFix, confidence, affectedComponent.
Do not include markdown. Do not suggest running destructive actions.
Input JSON:\n${JSON.stringify(r).slice(0, 6000)}` }]}],
    generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
  };
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.GEMINI_API_KEY}`, {
    method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(prompt)
  });
  if (!res.ok) return null;
  const data: any = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;
  try { return JSON.parse(text); } catch { return null; }
}

function formatTelegram(r: Report, diag: {cause:string; fix:string; confidence:string}, ai: any) {
  const lines = [
    '🚨 URBAN COMPANY CASE STUDY — ERROR REPORT',
    '',
    `Incident ID: ${r.refId || 'N/A'}`,
    `Severity: ${r.severity || 'UNKNOWN'}`,
    `Application: ${r.appName || 'Unknown'}`,
    `Environment: ${r.deployment || 'production'}`,
    '',
    `Affected URL: ${r.appUrl || 'N/A'}`,
    `Page: ${r.page || 'N/A'}`,
    '',
    `Error: ${r.message || 'N/A'}`,
    `Category: ${r.category || 'N/A'}`,
    `HTTP Status: ${r.status ?? 'N/A'}`,
    `Component: ${r.component || 'N/A'}`,
    '',
    `Probable Root Cause: ${ai?.probableRootCause || diag.cause}`,
    `Suggested Fix: ${ai?.suggestedFix || diag.fix}`,
    `Confidence: ${ai?.confidence || diag.confidence}`,
    '',
    `Browser: ${r.browser || 'N/A'}`,
    `OS: ${r.os || 'N/A'}`,
    `Device: ${r.device || 'N/A'}`,
    `Viewport: ${r.viewport || 'N/A'}`,
    `Timestamp (IST): ${r.timestampIST || 'N/A'}`,
    `Timestamp (UTC): ${r.timestamp || 'N/A'}`,
    '',
    `Visitor comment: ${r.comment || '(none)'}`,
    '',
    `Repo: ${r.repo || 'N/A'}`,
  ];
  // Telegram limit safety
  return lines.join('\n').slice(0, 3900);
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const origin = pickOrigin(req, env);
    if (req.method === 'OPTIONS') return json({ ok: true }, 200, origin || '*');
    if (origin === '') return json({ ok: false, error: 'Origin not allowed' }, 403, '*');
    const url = new URL(req.url);
    if (url.pathname === '/health') return json({ ok: true, service: 'uc-case-study-error-reporter' }, 200, origin);
    if (req.method !== 'POST' || url.pathname !== '/report') return json({ ok: false, error: 'Not found' }, 404, origin);

    const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
    const limit = Number(env.RATE_LIMIT_REQUESTS || 20);
    const windowSec = Number(env.RATE_LIMIT_WINDOW_SECONDS || 600);
    if (!rateLimit(ip, limit, windowSec)) return json({ ok: false, error: 'Rate limit exceeded. Please try later.' }, 429, origin);

    const maxBytes = Number(env.MAX_BODY_BYTES || 20000);
    const raw = await req.text();
    if (raw.length > maxBytes) return json({ ok: false, error: 'Payload too large' }, 413, origin);

    let body: Report;
    try { body = JSON.parse(raw); } catch { return json({ ok: false, error: 'Invalid JSON' }, 400, origin); }

    const report: Report = {
      refId: clean(body.refId, 80),
      appName: clean(body.appName, 120),
      appUrl: clean(body.appUrl, 500),
      message: clean(body.message, 800),
      category: clean(body.category, 120),
      severity: clean(body.severity, 40),
      status: typeof body.status === 'number' ? body.status : null,
      stack: clean(body.stack, 1500),
      source: clean(body.source, 300),
      component: clean(body.component, 200),
      browser: clean(body.browser, 120),
      os: clean(body.os, 60),
      device: clean(body.device, 40),
      viewport: clean(body.viewport, 40),
      page: clean(body.page, 500),
      timestamp: clean(body.timestamp, 60),
      timestampIST: clean(body.timestampIST, 80),
      comment: clean(body.comment, 800),
      deployment: clean(body.deployment, 60),
      repo: clean(body.repo, 300),
      userAgent: clean(body.userAgent, 300),
    };

    if (!report.appName || !report.message || !report.appUrl) {
      return json({ ok: false, error: 'Missing required fields' }, 400, origin);
    }
    if (!isValidUrl(report.appUrl) || (report.page && !isValidUrl(report.page))) {
      return json({ ok: false, error: 'Invalid URL field' }, 400, origin);
    }

    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      return json({ ok: false, error: 'Server reporting is not configured' }, 503, origin);
    }

    const diag = ruleBasedDiagnosis(report);
    let ai = null;
    try { ai = await geminiDiagnosis(env, report); } catch { ai = null; }
    const text = formatTelegram(report, diag, ai);

    const tgRes = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }),
    });
    const tgData: any = await tgRes.json().catch(() => ({}));
    if (!tgRes.ok || !tgData.ok) {
      return json({ ok: false, error: 'Failed to deliver Telegram notification' }, 502, origin);
    }
    return json({ ok: true, refId: report.refId, delivered: true }, 200, origin);
  },
};
