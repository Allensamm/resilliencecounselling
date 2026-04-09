import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-gray-300">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-serif text-2xl font-semibold text-white mb-1">Resilience Counseling</p>
            <p className="text-xs tracking-widest uppercase text-amber-400 mb-5">Dallas–Fort Worth</p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs mb-6">
              Evidence-based counseling, addiction recovery, and coaching for individuals
              ready to build a stronger, more resilient life.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="tel:2149070089" className="hover:text-white transition-colors flex items-center gap-2">
                <span>📞</span> (214) 907-0089
              </a>
              <p className="flex items-start gap-2">
                <span>📍</span>
                <span>4514 Cole Ave #200<br/>Dallas, TX 75205</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest mb-4">Navigate</h4>
            <ul className="flex flex-col gap-2.5">
              {[['/', 'Home'], ['/about', 'About Rob'], ['/services', 'Services'], ['/addiction', 'Addiction Programs'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([h, l]) => (
                <li key={h}>
                  <Link href={h} className="text-sm text-gray-400 hover:text-white transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {['CBT Therapy', 'Anxiety Counseling', 'Depression Treatment', 'PTSD Support', 'Addiction Recovery', 'Life Coaching'].map(s => (
                <li key={s}>
                  <Link href="/services" className="text-sm text-gray-400 hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Resilience Counseling DFW. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gray-300 transition-colors">Good Faith Estimate</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
