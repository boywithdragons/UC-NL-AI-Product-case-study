import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div style={{position:'fixed', right:16, bottom:16, display:'flex', flexDirection:'column', gap:10, zIndex:120}}>
      {showTop && (
        <button className="btn btn-primary btn-sm" style={{boxShadow:'var(--shadow-soft)'}} onClick={() => window.scrollTo({top:0, behavior:'smooth'})} aria-label="Back to top">
          <ArrowUp size={14}/> Top
        </button>
      )}
    </div>
  )
}
