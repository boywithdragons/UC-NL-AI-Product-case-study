
import { useEffect, useState } from 'react'
import { ArrowUp, Bug, AlertTriangle } from 'lucide-react'
import { useErrorReporter } from './ErrorProvider'
import { config, apps } from '../lib/config'

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const { reportError } = useErrorReporter()
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div style={{position:'fixed', right:16, bottom:16, display:'flex', flexDirection:'column', gap:10, zIndex:120}}>
      {config.enableSimulation && (
        <button className="btn btn-secondary btn-sm" style={{boxShadow:'var(--shadow-soft)'}} onClick={() => reportError({ appName: apps.discovery.name, appUrl: apps.discovery.url, message: 'Simulated error: dashboard data request timed out (preview only).', category: 'Timeout', severity: 'MEDIUM', status: 503, force: true, component: 'simulation' })} aria-label="Simulate error popup">
          <Bug size={14}/> Simulate error
        </button>
      )}
      <button className="btn btn-secondary btn-sm" style={{boxShadow:'var(--shadow-soft)'}} onClick={() => reportError({ appName: 'Case Study Website', appUrl: window.location.href, message: 'User-initiated issue report from the case study website.', category: 'User-reported issue', severity: 'LOW', force: true, component: 'floating-report' })} aria-label="Report an issue">
        <AlertTriangle size={14}/> Report issue
      </button>
      {showTop && (
        <button className="btn btn-primary btn-sm" style={{boxShadow:'var(--shadow-soft)'}} onClick={() => window.scrollTo({top:0, behavior:'smooth'})} aria-label="Back to top">
          <ArrowUp size={14}/> Top
        </button>
      )}
    </div>
  )
}
