'use client'
import { useEffect, useRef } from 'react'

interface Props { children: React.ReactNode; className?: string; delay?: number }

export default function Aos({ children, className = '', delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => el.classList.add('visible'), delay); obs.unobserve(el) } },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])
  return <div ref={ref} className={`aos ${className}`}>{children}</div>
}
