import { useEffect, useRef, useState } from 'react'
import { ExternalLink, RefreshCw, Maximize2, AlertCircle } from 'lucide-react'
import { useErrorReporter } from './ErrorProvider'

type Props = {
  title: string
  url: string
  appName: string
  minHeight?: number
}

export function AppEmbed({ title, url, appName, minHeight = 900 }: Props) {
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [key, setKey] = useState(0)
  const timer = useRef<number | null>(null)
  const loaded = useRef(false)
  const { reportError } = useErrorReporter()
  const wrapRef = useRef<HTMLDivElement>(null)

  const clearTimer = () => { if (timer.current) { window.clearTimeout(timer.current); timer.current = null } }

  const start = () => {
    setLoading(true); setFailed(false); loaded.current = false; clearTimer()
    timer.current = window.setTimeout(() => {
      if (!loaded.current) {
        setLoading(false); setFailed(true)
        reportError({ appName, appUrl: url, message: 'The application did not finish loading within the expected time. This may be a temporary network issue or an embedding restriction.', category: 'Timeout / Embed Load Failure', severity: 'MEDIUM', component: 'iframe-embed' })
      }
    }, 20000)
  }

  useEffect(() => { start(); return clearTimer }, [key, url])

  const onLoad = () => {
    loaded.current = true
    clearTimer()
    setLoading(false)
    // Load event confirms the frame loaded, but cannot guarantee cross-origin app rendered successfully.
  }

  const retry = () => { setKey(k => k + 1) }
  const fullscreen = () => {
    const el = wrapRef.current
    if (!el) return
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else el.requestFullscreen?.().catch(() => { window.open(url, '_blank', 'noopener,noreferrer') })
  }

  const frameH = `max(${minHeight}px, 82vh)`

  return (
    <div className="embed-shell" ref={wrapRef}>
      <div className="embed-toolbar">
        <div className="embed-toolbar-left">
          <span className="embed-status">
            <span className={`status-dot ${failed ? 'error' : loading ? 'loading' : 'live'}`} aria-hidden="true"></span>
            {failed ? 'Load issue' : loading ? 'Loading live app...' : 'Live app loaded'}
          </span>
          <span className="embed-url" title={url}>{url}</span>
        </div>
        <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
          <button className="btn btn-ghost btn-sm" onClick={retry} aria-label={`Refresh ${appName}`}><RefreshCw size={14}/> Refresh</button>
          <button className="btn btn-ghost btn-sm" onClick={fullscreen} aria-label="Full screen"><Maximize2 size={14}/> Full screen</button>
          <a className="btn btn-ghost btn-sm" href={url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> Open original</a>
        </div>
      </div>

      <div className="embed-frame-wrap" style={{minHeight}}>
        {loading && (
          <div className="embed-loading" aria-live="polite">
            <div className="spinner" aria-hidden="true"></div>
            <p>Loading {appName}...</p>
            <p className="small muted">Loading the live deployed application. If it takes too long, you can open the original site.</p>
            <a className="btn btn-secondary btn-sm" href={url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> Open original</a>
          </div>
        )}
        {failed && (
          <div className="embed-fallback" role="alert">
            <div style={{width:48, height:48, borderRadius:12, background:'rgba(220,38,38,0.08)', color:'#dc2626', display:'flex', alignItems:'center', justifyContent:'center'}}><AlertCircle size={24} /></div>
            <h3>Unable to load {appName} here</h3>
            <p>The live application may be temporarily unavailable, slow to respond, or restricted by browser embedding rules. The original project remains independently deployed.</p>
            <div style={{display:'flex', gap:10, flexWrap:'wrap', justifyContent:'center'}}>
              <button className="btn btn-primary" onClick={retry}><RefreshCw size={15}/> Try again</button>
              <a className="btn btn-secondary" href={url} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/> Open original website</a>
            </div>
          </div>
        )}
        {!failed && (
          <iframe
            key={key}
            title={title}
            src={url}
            loading="lazy"
            onLoad={onLoad}
            style={{ width:'100%', height: frameH, minHeight, border:0, display:'block', background:'#fff' }}
            allow="clipboard-write; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
      <div style={{padding:'10px 16px', borderTop:'1px solid var(--line)', background:'#fbf8ff', display:'flex', justifyContent:'space-between', gap:12, flexWrap:'wrap'}}>
        <span className="small muted">Embedded from the original live deployment. Functional behavior remains owned by the original project.</span>
        <a className="small" href={url} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex', alignItems:'center', gap:6}}>Open in new tab <ExternalLink size={12}/></a>
      </div>
    </div>
  )
}
