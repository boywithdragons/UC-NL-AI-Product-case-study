import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { DiscoveryPage } from './pages/DiscoveryPage'
import { PlannerPage } from './pages/PlannerPage'

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

function SectionScrollHandler() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const raw = hash.replace(/^#/, '')
    const scrollToId = (id: string) => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    }
    if (raw.startsWith('/section/')) {
      const id = raw.replace('/section/', '').trim()
      if (!id) return
      const t = window.setTimeout(() => scrollToId(id), 140)
      return () => window.clearTimeout(t)
    }
    if (raw.startsWith('/') && raw.includes('#', 1)) {
      const idx = raw.indexOf('#', 1)
      const id = raw.slice(idx + 1)
      if (id) {
        const t = window.setTimeout(() => scrollToId(id), 140)
        return () => window.clearTimeout(t)
      }
    }
    const legacy = raw.replace(/^\//, '')
    const legacyMap: Record<string, string> = { decisions: 'prioritization', impact: 'metrics' }
    if (legacyMap[legacy]) {
      const t = window.setTimeout(() => scrollToId(legacyMap[legacy]), 140)
      return () => window.clearTimeout(t)
    }
    if (['summary','context','discovery','problem','prioritization','solution','metrics','roadmap','validation','tradeoffs','architecture','about'].includes(legacy)) {
      const t = window.setTimeout(() => scrollToId(legacy), 140)
      return () => window.clearTimeout(t)
    }
    if (legacy && document.getElementById(legacy)) {
      const t = window.setTimeout(() => scrollToId(legacy), 140)
      return () => window.clearTimeout(t)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <div className="app-bg">
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <SectionScrollHandler />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<CaseStudyPage />} />
          <Route path="/discovery" element={<DiscoveryPage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="*" element={<CaseStudyPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
