'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const links = [
  { href: '/',         label: 'Home' },
  { href: '/about',    label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/addiction',label: 'Addiction' },
  { href: '/blog',     label: 'Blog' },
  { href: '/contact',  label: 'Contact' },
]

export default function Navbar() {
  const path = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [path])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/96 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-xl font-semibold text-forest-700 group-hover:text-forest-800 transition-colors">
            Resilience
          </span>
          <span className="text-[10px] tracking-[0.28em] uppercase text-amber-500 font-medium">
            Counseling DFW
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`nav-ul text-sm font-medium transition-colors ${
                path === href ? 'text-yellow-600 active' : 'text-gray-600 hover:text-yellow-600'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center bg-forest-700 hover:bg-forest-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
        >
          Book a Session
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-center w-9 h-9 gap-1.5"
          aria-label="Toggle menu"
        >
          {[
            open ? 'translate-y-2 rotate-45' : '',
            open ? 'opacity-0' : '',
            open ? '-translate-y-2 -rotate-45' : '',
          ].map((cls, i) => (
            <span
              key={i}
              className={`block h-0.5 w-6 bg-forest-700 transition-all duration-300 ${cls}`}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-mist px-6 py-5 flex flex-col gap-4">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium py-1 ${path === href ? 'text-forest-700' : 'text-gray-700'}`}
            >
              {label}
            </Link>
          ))}
          <Link href="/contact" className="mt-2 text-center bg-forest-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full">
            Book a Session
          </Link>
        </div>
      </div>
    </header>
  )
}
