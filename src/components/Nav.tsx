import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ExternalLink } from 'lucide-react'
import { config } from '../lib/config'

type NavItem = { label: string; type: 'route'; to: string; end?: boolean } | { label: string; type: 'section'; id: string }

const navItems: NavItem[] = [
  { type: 'route', to: '/', label: 'Case Study', end: true },
  { type: 'route', to: '/discovery', label: 'Discovery Dashboard', end: false },
  { type: 'route', to: '/planner', label: 'Home Care Planner', end: false },
  { type: 'section', id: 'prioritization', label: 'Product Decisions' },
  { type: 'section', id: 'metrics', label: 'Impact & Validation' },
  { type: 'section', id: 'architecture', label: 'Architecture' },
  { type: 'section', id: 'about', label: 'About Aditya' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const navigate = useNavigate()
  const menuRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [loc.pathname, loc.hash])

  const goToSection = useCallback((id: string) => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    const scrollOpts: ScrollIntoViewOptions = { behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' }
    const doScroll = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView(scrollOpts)
        try {
          history.replaceState(null, '', '#/section/' + id)
        } catch {
          /* ignore */
        }
      }
    }
    if (loc.pathname !== '/') {
      navigate('/')
      window.setTimeout(doScroll, 140)
    } else {
      doScroll()
    }
  }, [loc.pathname, navigate])

  useEffect(() => {
    if (!open) return
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open && menuRef.current) {
      const first = menuRef.current.querySelector<HTMLElement>('a, button:not([disabled])')
      first?.focus()
    }
  }, [open])

  const isRouteActive = (to: string, end?: boolean) => {
    if (end) return loc.pathname === '/'
    return loc.pathname.startsWith(to)
  }

  return (
    <header className={"topbar " + (scrolled ? 'scrolled' : '')}>
      <div className="topbar-inner">
        <Link to="/" className="brand" aria-label="Go to case study home">
          <span className="brand-mark">AK</span>
          <span className="brand-name">Urban Company <span style={{color:'var(--muted)', fontWeight:500}}>Case Study</span></span>
        </Link>

        <button
          ref={toggleRef}
          className="mobile-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav ref={menuRef} id="primary-navigation" className={"nav-links " + (open ? 'nav-open' : '')} aria-label="Primary">
          {navItems.map(item => {
            if (item.type === 'route') {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={() => 'nav-link ' + (isRouteActive(item.to, item.end) ? 'active' : '')}
                >
                  {item.label}
                </NavLink>
              )
            }
            return (
              <button
                key={item.id}
                type="button"
                className="nav-link nav-link-btn"
                onClick={() => goToSection(item.id)}
              >
                {item.label}
              </button>
            )
          })}
          <a className="nav-link nav-link-ext" href={config.portfolioUrl} target="_blank" rel="noopener noreferrer">
            Portfolio <ExternalLink size={12} />
          </a>
        </nav>
      </div>
    </header>
  )
}
