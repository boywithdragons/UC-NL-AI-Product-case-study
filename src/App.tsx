
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { FloatingActions } from './components/FloatingActions'
import { ScrollProgress } from './components/ScrollProgress'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { DiscoveryPage } from './pages/DiscoveryPage'
import { PlannerPage } from './pages/PlannerPage'
import { ErrorProvider } from './components/ErrorProvider'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <ErrorProvider>
      <div className="app-bg">
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <ScrollToTop />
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
        <FloatingActions />
      </div>
    </ErrorProvider>
  )
}
