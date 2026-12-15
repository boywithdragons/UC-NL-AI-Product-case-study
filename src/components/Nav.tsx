
import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ExternalLink } from 'lucide-react'
import { config } from '../lib/config'

const links = [
  { to: '/', label: 'Case Study', end: true },
  { to: '/discovery', label: 'Discovery Dashboard', end: false },
  { to: '/planner', label: 'Home Care Planner', end: false },
  { to: '/#decisions', label: 'Product Decisions', hash: true },
  { to: '/#impact', label: 'Impact & Validation', hash: true },
  { to: '/#architecture', label: 'Architecture', hash: true },
  { to: '/#about', label: 'About Aditya', hash: true },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [loc.pathname, loc.hash])

  const goHash = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    const id = to.replace('/#', '')
    if (loc.pathname === '/') {
      e.preventDefault()
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.replaceState(null, '', `#/#${id}`)
    }
  }

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="topbar-inner">
        <Link to="/" className="brand" aria-label="Go to case study home">
          <span className="brand-mark">AK</span>
          <span className="brand-name">Urban Company <span style={{color:'var(--muted)', fontWeight:500}}>Case Study</span></span>
        </Link>

        <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Primary">
          {links.map(l => l.hash ? (
            <Link key={l.to} to={l.to} className="nav-link" onClick={(e) => goHash(e, l.to)}>{l.label}</Link>
          ) : (
            <NavLink key={l.to} to={l.to} end={l.end} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
          <a className="nav-link nav-link-ext" href={config.portfolioUrl} target="_blank" rel="noopener noreferrer">
            Portfolio <ExternalLink size={12} />
          </a>
        </nav>
      </div>
    </header>
  )
}
