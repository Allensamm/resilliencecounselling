import Link from 'next/link'
import Aos from '@/components/Aos'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resilience Counseling DFW | CBT Therapy in Dallas, TX',
  description: 'Evidence-based counseling, addiction recovery, and coaching in Dallas. Rob Clark, LPC — building resilience through proven CBT methods.',
}

const services = [
  { icon: '🧠', title: 'Cognitive Behavioral Therapy', desc: 'The gold standard in evidence-based talk therapy. We identify and rewire the thought patterns driving your pain.' },
  { icon: '🌊', title: 'Anxiety & Stress', desc: 'Practical CBT tools to break the anxiety cycle and reclaim your sense of calm and control.' },
  { icon: '☀️', title: 'Depression', desc: 'Compassionate, structured support to help you rediscover energy, meaning, and motivation.' },
  { icon: '🛡️', title: 'PTSD & Trauma', desc: 'Evidence-based trauma treatment in a safe, steady therapeutic environment.' },
  { icon: '🔄', title: 'Addiction Recovery', desc: 'Our flexible 90-day outpatient program lets you recover while keeping your life intact.' },
  { icon: '🧭', title: 'Life Coaching', desc: 'Goal-focused coaching to gain clarity, break through barriers, and build the life you want.' },
]

const stats = [
  { value: '15+', label: 'Years of Practice' },
  { value: 'CBT', label: 'Beck Institute Trained' },
  { value: '90', label: 'Day Recovery Program' },
  { value: 'LPC', label: 'Texas Licensed' },
]

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center bg-forest-700 overflow-hidden pt-20">
        {/* Geometric bg shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/4 float" />
          <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-forest-800 rounded-full opacity-60 -translate-x-1/3 translate-y-1/4 float-slow" />
          <div className="absolute top-1/2 left-1/2 w-px h-full bg-white/5 -translate-x-1/2 -translate-y-1/2 rotate-12" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center py-24">
          {/* Text */}
          <div>
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              CBT Counseling · Dallas, TX
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-white leading-tight mb-6">
              Resilience Isn&apos;t Born.{' '}
              <em className="italic text-amber-400">It&apos;s Built.</em>
            </h1>
            <p className="text-forest-200 text-lg leading-relaxed mb-8 max-w-lg">
              Through evidence-based CBT therapy, outpatient addiction recovery, and focused
              coaching — I help you break old patterns, overcome real challenges, and build
              the mental strength to thrive.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/contact"
                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-lg"
              >
                Start Your Journey
              </Link>
              <Link
                href="/about"
                className="border border-white/30 hover:border-white text-white font-medium px-7 py-3.5 rounded-full transition-colors"
              >
                Meet Rob Clark
              </Link>
            </div>
            <div className="flex flex-wrap gap-5 text-sm text-forest-300">
              {['Licensed LPC', 'Beck Institute CBT', 'In-Person & Telehealth'].map(t => (
                <span key={t} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Stats card */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`bg-white/10 backdrop-blur border border-white/10 rounded-2xl p-6 text-white ${i === 1 ? 'mt-6' : ''} ${i === 3 ? '-mt-6' : ''}`}
              >
                <p className="font-serif text-3xl font-bold text-amber-400 mb-1">{s.value}</p>
                <p className="text-forest-200 text-xs tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Rob's Story teaser ── */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <Aos>
            <div className="bg-forest-700 rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/3" aria-hidden />
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-4">30% Survival Odds</p>
              <p className="font-serif text-2xl font-semibold leading-snug mb-4">
                &ldquo;I was 20 years old when I was diagnosed with Acute Myeloid Leukemia.
                The odds were against me. But I made it — and that experience changed everything.&rdquo;
              </p>
              <p className="text-forest-200 text-sm">— Rob Clark, LPC</p>
            </div>
          </Aos>
          <Aos delay={100}>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest mb-3">About Rob</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 mb-5 leading-snug">
              A Therapist Who Knows Resilience Firsthand
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              Rob Clark isn&apos;t just trained in resilience — he&apos;s lived it. After surviving
              Acute Myeloid Leukemia with only a 30% chance of survival in his college years,
              Rob understands what it means to face the impossible and come through the other side.
            </p>
            <p className="text-gray-600 leading-relaxed mb-7">
              That lived experience, combined with advanced CBT training at The Beck Institute,
              shapes every session. Rob brings both clinical expertise and genuine human
              understanding to the people he works with.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-md"
            >
              Read Rob&apos;s Story
            </Link>
          </Aos>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest text-center mb-3">What We Offer</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 text-center mb-4">
              Specialized Support for Real Life
            </h2>
            <div className="divider" />
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-14 leading-relaxed">
              Every service is grounded in evidence-based methods — especially CBT — and tailored
              to your specific goals and challenges.
            </p>
          </Aos>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Aos key={s.title} delay={i * 80}>
                <div className="card-hover bg-offwhite rounded-2xl p-7 border border-gray-100 h-full">
                  <div className="text-3xl mb-4">{s.icon}</div>
                  <h3 className="font-serif text-lg font-semibold text-forest-700 mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Aos>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center gap-2 text-forest-700 font-semibold hover:text-forest-800 transition-colors">
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Addiction Program highlight ── */}
      <section className="diagonal-band py-32 bg-forest-700 text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <Aos>
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-4">Outpatient Recovery</p>
            <h2 className="font-serif text-4xl font-semibold leading-snug mb-5">
              The 90-Day Recovery Program
            </h2>
            <p className="text-forest-200 leading-relaxed mb-5">
              You shouldn&apos;t have to choose between getting better and keeping your life.
              Our 90-day outpatient addiction program combines individual and group therapy
              so you can recover while staying home, working, and maintaining the life you&apos;ve built.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {[
                'No inpatient stay required',
                'Individual + group therapy',
                'Maintain your job and family life',
                'CBT-based relapse prevention',
                'Personalized recovery roadmap',
              ].map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-forest-200">
                  <span className="text-amber-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/addiction"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Learn About the Program
            </Link>
          </Aos>
          <Aos delay={120}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: '90', l: 'Day Program' },
                { n: 'CBT', l: 'Based Approach' },
                { n: '0', l: 'Inpatient Required' },
                { n: '2', l: 'Types of Therapy' },
              ].map(({ n, l }) => (
                <div key={l} className="bg-white/10 border border-white/10 rounded-2xl p-6 text-center">
                  <p className="font-serif text-3xl font-bold text-amber-400 mb-1">{n}</p>
                  <p className="text-forest-200 text-xs">{l}</p>
                </div>
              ))}
            </div>
          </Aos>
        </div>
      </section>

      {/* ── What is CBT ── */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest mb-3">The Method</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 mb-4">Why CBT Works</h2>
            <div className="divider" />
            <p className="text-gray-600 leading-relaxed mt-6 mb-10 max-w-2xl mx-auto">
              Cognitive Behavioral Therapy is one of the most researched and effective forms of
              psychotherapy available. It works by identifying the connection between your thoughts,
              feelings, and behaviors — then actively changing the patterns that are holding you back.
              Unlike approaches that revisit the past indefinitely, CBT is focused, practical, and
              goal-oriented.
            </p>
          </Aos>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '💭', title: 'Identify', desc: 'Uncover the distorted thought patterns fueling your struggles.' },
              { icon: '🔄', title: 'Challenge', desc: 'Question the accuracy and usefulness of those thoughts.' },
              { icon: '🌱', title: 'Transform', desc: 'Replace harmful patterns with healthier, more adaptive responses.' },
            ].map((s, i) => (
              <Aos key={s.title} delay={i * 80}>
                <div className="card-hover bg-white rounded-2xl p-7 border border-gray-100 h-full text-left">
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h3 className="font-serif text-lg font-semibold text-forest-700 mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Aos>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-white">
        <Aos>
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl font-semibold text-forest-800 mb-5">
              Ready to Build Your Resilience?
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Every journey starts with one conversation. Reach out today for a free
              consultation and let&apos;s talk about what you need.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="bg-forest-700 hover:bg-forest-800 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg text-lg"
              >
                Get in Touch
              </Link>
              <a
                href="tel:2149070089"
                className="border-2 border-forest-700 text-forest-700 font-semibold px-8 py-4 rounded-full hover:bg-forest-50 transition-colors text-lg"
              >
                (214) 907-0089
              </a>
            </div>
          </div>
        </Aos>
      </section>
    </>
  )
}
