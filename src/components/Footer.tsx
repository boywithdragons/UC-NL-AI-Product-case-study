
import { config } from '../lib/config'
import { Globe, ArrowUpRight } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './Icons'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <span className="brand-mark">AK</span>
            <div>
              <p className="footer-name">Aditya Kumar</p>
              <p className="footer-role">AI Product Manager &amp; GenAI Builder</p>
            </div>
          </div>
          <p className="footer-note">
            Independent portfolio case study. Not affiliated with or endorsed by Urban Company.
            Built to demonstrate AI product thinking, discovery, prototyping, and measurement.
          </p>
          <p className="footer-copy">© {new Date().getFullYear()} Aditya Kumar · Built with React + TypeScript · Hosted on GitHub Pages</p>
        </div>
        <div className="footer-right">
          <p className="footer-col-title">Project</p>
          <a href={config.discoveryUrl} target="_blank" rel="noopener noreferrer" className="footer-link">Discovery Dashboard <ArrowUpRight size={13}/></a>
          <a href={config.plannerUrl} target="_blank" rel="noopener noreferrer" className="footer-link">Home Care Planner <ArrowUpRight size={13}/></a>
          <a href={config.repoUrl} target="_blank" rel="noopener noreferrer" className="footer-link">Case Study Repo <ArrowUpRight size={13}/></a>
        </div>
        <div className="footer-right">
          <p className="footer-col-title">Connect</p>
          <a href={config.portfolioUrl} target="_blank" rel="noopener noreferrer" className="footer-link"><Globe size={14}/> Portfolio</a>
          <a href={config.githubProfile} target="_blank" rel="noopener noreferrer" className="footer-link"><GitHubIcon size={14}/> GitHub</a>
          <a href={config.linkedinUrl} target="_blank" rel="noopener noreferrer" className="footer-link"><LinkedInIcon size={14}/> LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
