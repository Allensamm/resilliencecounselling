'use client'
import { useEffect } from 'react'

export default function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress')
    if (!bar) return
    const fn = () => {
      const t = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = t > 0 ? (window.scrollY / t) * 100 + '%' : '0%'
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return <div id="scroll-progress" />
}
