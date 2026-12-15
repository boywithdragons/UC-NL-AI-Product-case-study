
import { useEffect, useState } from 'react'
export function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0)
    }
    on(); window.addEventListener('scroll', on, {passive:true}); window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return <div aria-hidden="true" style={{position:'fixed', top:0, left:0, right:0, height:3, zIndex:200, background:'transparent'}}><div style={{height:'100%', width:`${p}%`, background:'linear-gradient(90deg, var(--accent), var(--accent-3))', transition:'width 60ms linear'}} /></div>
}
