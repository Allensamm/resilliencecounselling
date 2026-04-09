import Link from 'next/link'
import Aos from '@/components/Aos'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Addiction Recovery Program',
  description: '90-day outpatient addiction recovery program in Dallas, TX. Individual and group CBT-based therapy. Recover without leaving your life behind.',
}

const phases = [
  {
    phase: 'Phase 1',
    weeks: 'Weeks 1–4',
    title: 'Assessment & Foundation',
    desc: 'Thorough intake and evaluation to understand your history, triggers, and goals. Establish your personalized recovery roadmap.',
    items: ['Individual assessment sessions', 'Trigger identification', 'Recovery goal setting', 'Introduction to CBT principles'],
  },
  {
    phase: 'Phase 2',
    weeks: 'Weeks 5–10',
    title: 'Core CBT Work',
    desc: 'Intensive individual and group therapy targeting the thought patterns and behaviors driving addictive behavior.',
    items: ['Weekly individual CBT sessions', 'Group therapy twice weekly', 'Cognitive restructuring exercises', 'Relapse prevention strategies'],
  },
  {
    phase: 'Phase 3',
    weeks: 'Weeks 11–13',
    title: 'Integration & Independence',
    desc: 'Build sustainable habits, strengthen your support network, and develop a clear plan for long-term sobriety.',
    items: ['Maintenance planning', 'Family/relationship work', 'Community resource connections', 'Long-term coping toolkit'],
  },
]

const substances = [
  'Alcohol', 'Prescription medications', 'Opioids', 'Stimulants (cocaine, meth)',
  'Cannabis', 'Benzodiazepines', 'Co-occurring mental health + addiction',
]

const faqs = [
  { q: 'Do I have to take time off work?', a: 'No. The program is designed around your schedule. Sessions are conducted in the evenings and on days that work for your work and family commitments.' },
  { q: 'What makes this outpatient program different from inpatient rehab?', a: 'Inpatient rehab removes you from your life entirely. Our outpatient model lets you maintain your job, stay with family, and build recovery skills in the real world — which actually improves long-term outcomes for many people.' },
  { q: 'Is CBT proven effective for addiction?', a: 'Yes. CBT is one of the most evidence-supported approaches for addiction treatment, with decades of research showing it significantly reduces relapse rates by addressing the thinking patterns and environmental triggers that drive substance use.' },
  { q: 'What if I relapse during the program?', a: 'Relapse is addressed as part of the treatment, not as a failure. We work on relapse prevention throughout and use any setbacks as learning opportunities within your recovery plan.' },
  { q: 'How do I get started?', a: 'Call us at (214) 907-0089 or use the contact form. We\'ll schedule a free consultation to discuss whether the program is the right fit.' },
]

export default function AddictionPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-32 pb-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-0 right-0 w-96 h-96 bg-forest-900 rounded-full opacity-50 translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest-900 rounded-full opacity-30 -translate-x-1/4 translate-y-1/4" />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Outpatient Recovery
            </span>
            <h1 className="font-serif text-5xl font-semibold text-white leading-tight mb-6">
              The 90-Day Recovery Program
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
              You shouldn&apos;t have to lose your life to save it. Our outpatient addiction
              program lets you get the structured support you need — while keeping your
              job, your family, and your home.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-lg">
                Apply for the Program
              </Link>
              <a href="tel:2149070089" className="border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 font-medium px-7 py-3.5 rounded-full transition-colors">
                Call (214) 907-0089
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Outpatient ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest mb-3">The Case for Outpatient</p>
            <h2 className="font-serif text-3xl font-semibold text-forest-800 mb-5">
              Recover Without Leaving Your Life Behind
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Traditional inpatient rehab removes you from your environment, your support
              system, and your responsibilities — often for 30 to 90 days. For many people,
              that&apos;s simply not realistic, and it&apos;s not always necessary.
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              Research shows that outpatient treatment can be just as effective as inpatient for
              many individuals — particularly when it&apos;s structured, CBT-based, and includes
              both individual and group components.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our 90-day program is designed to give you the intensity and structure of a serious
              recovery program, scheduled around your real life.
            </p>
          </Aos>
          <Aos delay={100}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🏠', label: 'Stay Home', desc: 'No residential stay required' },
                { icon: '💼', label: 'Keep Working', desc: 'Flexible scheduling around your job' },
                { icon: '👨‍👩‍👧', label: 'Stay Connected', desc: 'Maintain family relationships' },
                { icon: '📅', label: '90 Days', desc: 'Structured, proven timeline' },
              ].map(b => (
                <div key={b.label} className="card-hover bg-offwhite rounded-2xl p-6 border border-gray-100">
                  <div className="text-3xl mb-3">{b.icon}</div>
                  <p className="font-semibold text-forest-700 mb-1">{b.label}</p>
                  <p className="text-gray-500 text-xs">{b.desc}</p>
                </div>
              ))}
            </div>
          </Aos>
        </div>
      </section>

      {/* ── Program Phases ── */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-6xl mx-auto px-6">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest text-center mb-3">How It Works</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 text-center mb-4">Program Structure</h2>
            <div className="divider mb-14" />
          </Aos>
          <div className="grid md:grid-cols-3 gap-6">
            {phases.map((p, i) => (
              <Aos key={p.phase} delay={i * 100}>
                <div className="card-hover bg-white rounded-2xl border border-gray-100 overflow-hidden h-full">
                  <div className="bg-forest-700 px-7 py-5">
                    <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">{p.phase} · {p.weeks}</span>
                    <h3 className="font-serif text-xl font-semibold text-white mt-1">{p.title}</h3>
                  </div>
                  <div className="p-7">
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.desc}</p>
                    <ul className="flex flex-col gap-2">
                      {p.items.map(item => (
                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="text-amber-400 text-xs">▸</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Aos>
            ))}
          </div>
        </div>
      </section>

      {/* ── Substances ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest text-center mb-3">Who We Help</p>
            <h2 className="font-serif text-3xl font-semibold text-forest-800 text-center mb-10">
              We Work With Addiction To
            </h2>
          </Aos>
          <Aos delay={80}>
            <div className="flex flex-wrap justify-center gap-3">
              {substances.map(s => (
                <span key={s} className="bg-mist text-forest-700 text-sm font-medium px-5 py-2.5 rounded-full border border-forest-100">
                  {s}
                </span>
              ))}
            </div>
          </Aos>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-3xl mx-auto px-6">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest text-center mb-3">Common Questions</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 text-center mb-4">FAQ</h2>
            <div className="divider mb-12" />
          </Aos>
          <div className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <Aos key={f.q} delay={i * 60}>
                <details className="group bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-medium text-forest-800 hover:bg-offwhite transition-colors">
                    <span>{f.q}</span>
                    <span className="shrink-0 text-amber-400 text-xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-6 pb-5 pt-2 text-gray-500 text-sm leading-relaxed border-t border-gray-100">{f.a}</div>
                </details>
              </Aos>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-charcoal text-center">
        <Aos>
          <div className="max-w-xl mx-auto px-6">
            <h2 className="font-serif text-3xl font-semibold text-white mb-4">Take the First Step Today</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Recovery is possible. Call or message us to discuss whether the program is the right fit.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
                Apply Now
              </Link>
              <a href="tel:2149070089" className="border border-gray-600 text-gray-300 hover:text-white font-medium px-7 py-3.5 rounded-full transition-colors">
                (214) 907-0089
              </a>
            </div>
          </div>
        </Aos>
      </section>
    </>
  )
}
