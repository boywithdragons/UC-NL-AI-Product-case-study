
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import { GitHubIcon } from '../components/Icons'
import { AppEmbed } from '../components/AppEmbed'
import { apps } from '../lib/config'
import { useErrorReporter } from '../components/ErrorProvider'

const app = apps.discovery

export function DiscoveryPage() {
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
              <button className="btn btn-ghost btn-sm" onClick={() => reportError({ appName: app.name, appUrl: app.url, message: 'User reported an issue from the Discovery Dashboard page.', category: 'User-reported issue', severity: 'MEDIUM', force: true, component: 'discovery-page' })}>Report an issue</button>
            </div>
          )}
        </div>

        <AppEmbed title="Urban Company Voice of Customer Discovery Dashboard" url={app.url} appName={app.name} minHeight={1100} />

        <div className="card card-pad" style={{marginTop: 20}}>
          <p className="eyebrow">About this demo</p>
          <h2 style={{fontSize:20, fontWeight:800, marginBottom:10, letterSpacing:'-0.02em'}}>What you are seeing</h2>
          <p className="muted" style={{fontSize:14, lineHeight:1.8, maxWidth:900}}>
            This is the live, original Discovery Dashboard deployed from its own GitHub repository. It is embedded here without replacing its data or logic.
            The dashboard brings together public voice-of-customer signals (configured collectors for YouTube, Reddit, Google Play, Apple App Store) and AI-assisted structuring (Gemini) into an Opportunity Solution Tree, priority view, impact scenario model, and discovery Q&amp;A.
            Where this case study discusses business impact, those numbers are labeled as illustrative or proposed unless measured evidence exists.
          </p>
          <div className="pill-row" style={{marginTop:14}}>
            <span className="tag tag-accent">Gemini-assisted analysis</span>
            <span className="tag">Opportunity Solution Tree</span>
            <span className="tag">Priority matrix</span>
            <span className="tag">Impact scenario model</span>
            <span className="tag">Original live deployment</span>
          </div>
        </div>
      </div>
    </div>
  )
}
