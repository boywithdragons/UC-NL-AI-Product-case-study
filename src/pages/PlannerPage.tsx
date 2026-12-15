
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import { GitHubIcon } from '../components/Icons'
import { AppEmbed } from '../components/AppEmbed'
import { apps } from '../lib/config'
import { useErrorReporter } from '../components/ErrorProvider'

const app = apps.planner

export function PlannerPage() {
  const [open, setOpen] = useState(true)
  const { reportError } = useErrorReporter()
  return (
    <div style={{paddingTop: 96, paddingBottom: 48}}>
      <div className="container">
        <div className="app-banner">
          <div className="banner-top">
            <div>
              <p className="banner-kicker">Urban Company Home Care · {app.part}</p>
              <h1 className="banner-title">{app.question}</h1>
              {open && <p className="banner-desc">{app.description}</p>}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setOpen(v=>!v)} aria-expanded={open}>
              {open ? <><ChevronUp size={15}/> Collapse case study info</> : <><ChevronDown size={15}/> Show case study info</>}
            </button>
          </div>
          {open && (
            <div className="banner-controls">
              <Link to={app.ctaTo} className="btn btn-primary btn-sm">{app.ctaLabel} <ArrowRight size={14}/></Link>
              <a className="btn btn-secondary btn-sm" href={app.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={14}/> Open Original Website</a>
              <a className="btn btn-ghost btn-sm" href={app.repo} target="_blank" rel="noopener noreferrer"><GitHubIcon size={14}/> View Source Code</a>
              <button className="btn btn-ghost btn-sm" onClick={() => reportError({ appName: app.name, appUrl: app.url, message: 'User reported an issue from the Home Care Planner page.', category: 'User-reported issue', severity: 'MEDIUM', force: true, component: 'planner-page' })}>Report an issue</button>
            </div>
          )}
        </div>

        <AppEmbed title="Urban Company 90-Day Home Care Planner" url={app.url} appName={app.name} minHeight={1200} />

        <div className="card card-pad" style={{marginTop: 20}}>
          <p className="eyebrow">About this demo</p>
          <h2 style={{fontSize:20, fontWeight:800, marginBottom:10, letterSpacing:'-0.02em'}}>What you are seeing</h2>
          <p className="muted" style={{fontSize:14, lineHeight:1.8, maxWidth:900}}>
            This is the live, original Home Care Planner MVP deployed from its own GitHub repository. The planner uses <strong style={{color:'var(--ink)'}}>rule-based recommendation logic</strong> (not an LLM) to generate a personalized 90-day plan from the details you enter.
            It captures feedback (e.g., book-again / use-planner intent and comments) and can submit responses to a configured Google Apps Script endpoint for storage in Google Sheets.
            Any impact or validation claims in this case study are clearly labeled as proposed or awaiting measurement.
          </p>
          <div className="pill-row" style={{marginTop:14}}>
            <span className="tag tag-accent">Rule-based MVP</span>
            <span className="tag">90-day plan</span>
            <span className="tag">Feedback capture</span>
            <span className="tag">Google Apps Script integration</span>
            <span className="tag">Original live deployment</span>
          </div>
        </div>
      </div>
    </div>
  )
}
