
import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { X, AlertTriangle, ExternalLink, Send, RotateCcw } from 'lucide-react'
import { config } from '../lib/config'
import { makeRef, nowIST, safeText, classifyError, deviceInfo } from '../lib/utils'

export type ErrorReport = {
  refId: string
  appName: string
  appUrl: string
  message: string
  category: string
  severity: string
  status?: number
  stack?: string
  source?: string
  component?: string
}

type Ctx = {
  reportError: (e: Partial<ErrorReport> & { appName: string; appUrl: string; message: string; force?: boolean }) => void
}

const CtxObj = createContext<Ctx>({ reportError: () => {} })
export const useErrorReporter = () => useContext(CtxObj)

export function ErrorProvider({ children }: { children: ReactNode }) {
  const [err, setErr] = useState<ErrorReport | null>(null)
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'failed'>('idle')
  const [statusMsg, setStatusMsg] = useState('')
  const seen = useRef<Set<string>>(new Set())
  const closeBtn = useRef<HTMLButtonElement>(null)

  const reportError = useCallback((e: Partial<ErrorReport> & { appName: string; appUrl: string; message: string; force?: boolean }) => {
    const key = `${e.appName}|${e.message}|${e.status||''}`
    if (!e.force && seen.current.has(key)) return
    seen.current.add(key)
    const info = classifyError(e.message, e.status)
    const refId = e.refId || makeRef()
    setStatus('idle'); setStatusMsg(''); setComment('')
    setErr({
      refId,
      appName: e.appName,
      appUrl: e.appUrl,
      message: safeText(e.message, 500),
      category: e.category || info.category,
      severity: e.severity || info.severity,
      status: e.status,
      stack: safeText(e.stack, 1500),
      source: safeText(e.source, 300),
      component: safeText(e.component, 200),
    })
  }, [])

  useEffect(() => {
    if (err) setTimeout(() => closeBtn.current?.focus(), 50)
  }, [err])

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape') setErr(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setErr(null)

  const sendReport = async () => {
    if (!err) return
    const endpoint = config.errorReportEndpoint
    const d = deviceInfo()
    const payload = {
      refId: err.refId,
      appName: err.appName,
      appUrl: err.appUrl,
      message: err.message,
      category: err.category,
      severity: err.severity,
      status: err.status || null,
      stack: err.stack || null,
      source: err.source || null,
      component: err.component || null,
      browser: d.browser,
      os: d.os,
      device: d.device,
      viewport: d.viewport,
      userAgent: d.ua,
      page: window.location.href,
      timestamp: new Date().toISOString(),
      timestampIST: nowIST(),
      comment: safeText(comment, 800),
      deployment: 'github-pages',
      repo: err.appName.includes('Planner') ? config.plannerRepo : err.appName.includes('Discovery') ? config.discoveryRepo : config.repoUrl,
    }

    if (!endpoint) {
      // No backend configured: show manual fallback but do not fake success.
      setStatus('failed')
      setStatusMsg(`Reporting endpoint is not configured in this deployment (no fake notification sent). Your reference ID is ${err.refId}. You can copy the diagnostic summary and share it with Aditya via LinkedIn/GitHub.`)
      console.info('[ErrorReport][no-endpoint]', payload)
      return
    }
    setStatus('sending')
    setStatusMsg('Sending report to Aditya...')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || `Report failed (${res.status})`)
      setStatus('sent')
      setStatusMsg(`Thank you for reporting this issue. Aditya has been notified and will investigate it. Reference ID: ${err.refId}`)
    } catch (e: any) {
      setStatus('failed')
      setStatusMsg(`The report could not be sent right now. Reference ID: ${err.refId}. ${safeText(e?.message || 'Network error', 160)}`)
    }
  }

  const copySummary = async () => {
    if (!err) return
    const summary = `Urban Company Case Study Error\nRef: ${err.refId}\nApp: ${err.appName}\nURL: ${err.appUrl}\nCategory: ${err.category}\nMessage: ${err.message}\nTime: ${new Date().toISOString()}`
    try { await navigator.clipboard.writeText(summary); setStatusMsg('Diagnostic summary copied. You can paste it in a GitHub issue or LinkedIn message.'); }
    catch { setStatusMsg('Could not copy automatically. Reference ID: ' + err.refId) }
  }

  return (
    <CtxObj.Provider value={{ reportError }}>
      {children}
      {err && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Error report dialog" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
          <div className="modal">
            <div className="modal-header">
              <div style={{display:'flex', gap:14, alignItems:'flex-start'}}>
                <div className="modal-icon"><AlertTriangle size={22} /></div>
                <div>
                  <h2 className="modal-title">Unable to load this content</h2>
                  <p className="modal-sub">We encountered an issue while loading the <strong style={{color:'var(--ink)'}}>{err.appName}</strong>.</p>
                </div>
              </div>
              <button ref={closeBtn} className="modal-close" onClick={close} aria-label="Close dialog"><X size={20} /></button>
            </div>

            <div className="error-detail">
              <div className="error-detail-row"><span className="k">Affected application</span><span className="v">{err.appName}</span></div>
              <div className="error-detail-row"><span className="k">Error</span><span className="v">{err.message}</span></div>
              <div className="error-detail-row"><span className="k">Category</span><span className="v">{err.category}</span></div>
              <div className="error-detail-row"><span className="k">Reference ID</span><span className="v error-ref">{err.refId}</span></div>
              <div className="error-detail-row"><span className="k">Application URL</span><span className="v"><a href={err.appUrl} target="_blank" rel="noopener noreferrer" style={{wordBreak:'break-all'}}>{err.appUrl}</a></span></div>
            </div>

            <p className="modal-note">You can retry or report this issue directly to Aditya. No personal credentials or secret keys are included in reports.</p>

            <div className="report-field">
              <label htmlFor="err-comment">Tell Aditya what you were doing when this happened (optional)</label>
              <textarea id="err-comment" value={comment} onChange={e => setComment(e.target.value)} placeholder="Example: I clicked the Discovery Dashboard tab and the app did not load." maxLength={800} />
            </div>

            {status !== 'idle' && statusMsg && (
              <div className={`report-status ${status === 'sent' ? 'success' : status === 'failed' ? 'error' : 'loading'}`} role="status" aria-live="polite">
                {statusMsg}
                {status === 'sent' && (
                  <div style={{marginTop:12, display:'flex', flexWrap:'wrap', gap:8}}>
                    <a className="btn btn-secondary btn-sm" href={config.linkedinUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> Explore LinkedIn</a>
                    <a className="btn btn-secondary btn-sm" href={config.githubProfile} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> Explore GitHub</a>
                    <a className="btn btn-secondary btn-sm" href={config.portfolioUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> View Portfolio</a>
                  </div>
                )}
                {status === 'failed' && (
                  <div style={{marginTop:10, display:'flex', gap:8, flexWrap:'wrap'}}>
                    <button className="btn btn-secondary btn-sm" onClick={sendReport}><RotateCcw size={14}/> Retry send</button>
                    <button className="btn btn-ghost btn-sm" onClick={copySummary}>Copy diagnostic summary</button>
                    <a className="btn btn-ghost btn-sm" href={config.linkedinUrl} target="_blank" rel="noopener noreferrer">Contact via LinkedIn</a>
                  </div>
                )}
              </div>
            )}

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => { close(); window.location.reload(); }}><RotateCcw size={15}/> Try Again</button>
              <button className="btn btn-primary" onClick={sendReport} disabled={status === 'sending'}><Send size={15}/> {status === 'sending' ? 'Sending...' : 'Report it to Aditya'}</button>
              <a className="btn btn-ghost" href={err.appUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/> Open Original Website</a>
              <button className="btn btn-ghost" onClick={copySummary}>Copy summary</button>
              <button className="btn btn-ghost" onClick={close}>Return to Project</button>
            </div>
          </div>
        </div>
      )}
    </CtxObj.Provider>
  )
}
