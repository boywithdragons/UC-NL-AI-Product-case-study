
export function makeRef(prefix = 'UC-ERR') {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `${prefix}-${stamp}-${rand}`
}

export function nowIST() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'long',
  }).format(new Date())
}

export function safeText(v: unknown, max = 1200) {
  if (v == null) return ''
  const s = String(v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim()
  return s.length > max ? s.slice(0, max) + '…' : s
}

export function classifyError(msg: string, status?: number) {
  const m = (msg || '').toLowerCase()
  if (status === 404) return { category: 'Not Found (404)', severity: 'MEDIUM' }
  if (status === 503) return { category: 'Service Unavailable (503)', severity: 'HIGH' }
  if (status && status >= 500) return { category: `Server Error (${status})`, severity: 'HIGH' }
  if (status && status >= 400) return { category: `Request Error (${status})`, severity: 'MEDIUM' }
  if (m.includes('timeout') || m.includes('timed out')) return { category: 'Timeout', severity: 'MEDIUM' }
  if (m.includes('network') || m.includes('failed to fetch') || m.includes('offline')) return { category: 'Network Failure', severity: 'HIGH' }
  if (m.includes('script error') || m.includes('runtime')) return { category: 'JavaScript Runtime Error', severity: 'HIGH' }
  if (m.includes('blocked') || m.includes('frame') || m.includes('embed')) return { category: 'Embedding Restriction', severity: 'MEDIUM' }
  if (m.includes('apps script') || m.includes('sheets')) return { category: 'Google Integration Failure', severity: 'HIGH' }
  return { category: 'Application Error', severity: 'MEDIUM' }
}

export function deviceInfo() {
  const ua = navigator.userAgent
  let browser = 'Unknown'
  if (ua.includes('Edg/')) browser = 'Edge ' + (ua.match(/Edg\/([\d.]+)/)?.[1] || '')
  else if (ua.includes('Chrome/')) browser = 'Chrome ' + (ua.match(/Chrome\/([\d.]+)/)?.[1] || '')
  else if (ua.includes('Firefox/')) browser = 'Firefox ' + (ua.match(/Firefox\/([\d.]+)/)?.[1] || '')
  else if (ua.includes('Safari/') && !ua.includes('Chrome')) browser = 'Safari ' + (ua.match(/Version\/([\d.]+)/)?.[1] || '')
  const os = ua.includes('Windows') ? 'Windows' : ua.includes('Mac OS') ? 'macOS' : ua.includes('Android') ? 'Android' : ua.includes('iPhone') || ua.includes('iPad') ? 'iOS' : ua.includes('Linux') ? 'Linux' : 'Unknown'
  const device = /Mobi|Android|iPhone/i.test(ua) ? 'Mobile' : /iPad|Tablet/i.test(ua) ? 'Tablet' : 'Desktop'
  return { browser, os, device, ua: safeText(ua, 300), viewport: `${window.innerWidth}x${window.innerHeight}` }
}
