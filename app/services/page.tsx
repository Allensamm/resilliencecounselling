import Link from 'next/link'
import Aos from '@/components/Aos'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description: 'CBT counseling for anxiety, depression, PTSD, addiction recovery, and life coaching in Dallas, TX. Rob Clark, LPC.',
}

const services = [
  {
    icon: '🧠',
    title: 'Cognitive Behavioral Therapy (CBT)',
    tagline: 'Change the thoughts. Change the life.',
    desc: `CBT is the most rigorously studied form of psychotherapy in the world — and for good reason. It works by identifying the distorted thought patterns that drive emotional pain and behavioral problems, then actively replacing them with healthier, more accurate ways of thinking. It's practical, structured, and focused on real outcomes, not endless introspection.`,
    treats: ['Anxiety & worry', 'Depression', 'PTSD', 'Anger management', 'Addiction', 'Bipolar disorder', 'Schizophrenia', 'Life adjustment challenges'],
  },
  {
    icon: '🌊',
    title: 'Anxiety & Stress Counseling',
    tagline: 'Break the anxiety cycle for good.',
    desc: `Anxiety is more than feeling nervous — it's a pattern of thinking that convinces you the worst is always coming. CBT is uniquely suited to anxiety because it directly targets the cognitive distortions and avoidance behaviors that keep the cycle alive. You'll learn to recognize your triggers, challenge catastrophic thinking, and develop a toolkit for managing anxiety in real time.`,
    treats: ['Generalized anxiety disorder', 'Social anxiety', 'Panic attacks', 'Performance anxiety', 'Health anxiety', 'Work and career stress'],
  },
  {
    icon: '☀️',
    title: 'Depression Counseling',
    tagline: 'Feel like yourself again.',
    desc: `Depression tells you things that aren't true — that you're worthless, that nothing will get better, that trying is pointless. CBT systematically dismantles these narratives, helping you see your situation more accurately and take the small, consistent actions that rebuild momentum and meaning. We combine behavioral activation with cognitive work to get you moving forward again.`,
    treats: ['Major depressive disorder', 'Persistent low mood', 'Loss of motivation', 'Grief and bereavement', 'Post-relationship depression', 'Seasonal depression'],
  },
  {
    icon: '🛡️',
    title: 'PTSD & Trauma Counseling',
    tagline: 'Reclaim your peace.',
    desc: `Trauma rewires the brain and nervous system in ways that can feel inescapable. Whether you experienced a single traumatic event or prolonged adverse experiences, evidence-based CBT-informed trauma treatment creates a safe, structured path toward healing. We work at your pace to process what happened and restore your sense of safety and control.`,
    treats: ['PTSD', 'Complex trauma (C-PTSD)', 'Accident or injury trauma', 'Military/combat trauma', 'Childhood trauma', 'Emotional abuse recovery'],
  },
  {
    icon: '🧭',
    title: 'Life Coaching',
    tagline: 'Clarity. Direction. Action.',
    desc: `Not everyone who seeks support is dealing with a clinical issue — sometimes you just need clarity, structure, and accountability to reach your potential. Life coaching is forward-focused and results-oriented. We identify exactly where you are, define where you want to be, and build a concrete plan to bridge the gap.`,
    treats: ['Career transitions', 'Goal setting and accountability', 'Decision-making support', 'Confidence building', 'Work-life balance', 'Leadership development'],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-32 pb-20 bg-forest-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/3 pointer-events-none" aria-hidden />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Evidence-Based Care
            </span>
            <h1 className="font-serif text-5xl font-semibold text-white leading-tight mb-6">
              Services
            </h1>
            <p className="text-forest-200 text-lg leading-relaxed">
              Every service is grounded in CBT and adapted to your unique goals. Real methods,
              real results.
            </p>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-20">
          {services.map((s, i) => (
            <Aos key={s.title} delay={60}>
              <div className={`grid md:grid-cols-5 gap-10 items-start ${i % 2 !== 0 ? 'md:direction-rtl' : ''}`}>
                <div className="md:col-span-3">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{s.icon}</span>
                    <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest">{s.tagline}</p>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-forest-800 mb-4">{s.title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-forest-700 font-semibold hover:text-forest-800 transition-colors">
                    Book a session →
                  </Link>
                </div>
                <div className="md:col-span-2 bg-mist rounded-2xl p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber-500 mb-4">Conditions & Goals</p>
                  <ul className="flex flex-col gap-3">
                    {s.treats.map(t => (
                      <li key={t} className="flex items-center gap-3 text-gray-600 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-forest-500 shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {i < services.length - 1 && <div className="border-b border-gray-100 mt-10" />}
            </Aos>
          ))}
        </div>
      </section>

      {/* ── Addiction CTA ── */}
      <section className="py-16 bg-forest-700">
        <Aos>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-serif text-3xl font-semibold text-white mb-4">Looking for Addiction Support?</h2>
            <p className="text-forest-200 mb-8 max-w-lg mx-auto">Our 90-day outpatient recovery program has its own dedicated page with full details.</p>
            <Link href="/addiction" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
              View the Addiction Program →
            </Link>
          </div>
        </Aos>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-offwhite text-center">
        <Aos>
          <div className="max-w-xl mx-auto px-6">
            <h2 className="font-serif text-3xl font-semibold text-forest-800 mb-4">Not Sure Where to Start?</h2>
            <p className="text-gray-500 mb-8">Reach out and we&apos;ll talk through the right fit together.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-md">
              Contact Us
            </Link>
          </div>
        </Aos>
      </section>
    </>
  )
}
