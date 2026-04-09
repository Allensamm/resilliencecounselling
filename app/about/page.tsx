import Link from 'next/link'
import Aos from '@/components/Aos'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Rob Clark',
  description: 'Meet Rob Clark, LPC — cancer survivor, CBT specialist, and founder of Resilience Counseling DFW in Dallas, TX.',
}

const timeline = [
  { year: 'Age 20', title: 'Acute Myeloid Leukemia Diagnosis', desc: 'Faced a 30% survival rate, chemotherapy, and a bone marrow transplant. Learned firsthand what resilience requires.' },
  { year: 'Faith', title: 'Baptist College of Florida', desc: 'Studied Theology with a minor in Psychology — the beginning of a calling to help others navigate the hardest chapters of life.' },
  { year: 'Graduate', title: "Master's in Marriage & Family Counseling", desc: 'Earned his graduate degree from Southwestern Baptist Theological Seminary, equipping him with deep relational and clinical expertise.' },
  { year: 'Advanced', title: 'The Beck Institute, Philadelphia', desc: 'Trained at the world\'s leading center for Cognitive Behavioral Therapy, adding advanced CBT methods to his clinical toolkit.' },
  { year: 'Today', title: 'Resilience Counseling DFW', desc: 'Serving individuals, couples, and those in recovery from his Dallas office — with the lived experience and expertise to make a real difference.' },
]

const values = [
  { icon: '🔬', title: 'Evidence-Based Only', desc: 'Every method is grounded in research and proven outcomes — particularly CBT, the most studied form of therapy.' },
  { icon: '🤝', title: 'Collaborative', desc: 'Therapy is a partnership. You bring your life; I bring the tools. Together we chart the path forward.' },
  { icon: '🎯', title: 'Goal-Oriented', desc: 'Sessions have direction and purpose. You won\'t spend years in therapy without a clear sense of where you\'re headed.' },
  { icon: '💪', title: 'Strengths-Focused', desc: 'I believe you already have much of what you need inside you. Therapy helps you access and amplify it.' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-32 pb-20 bg-forest-700 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-0 right-0 w-80 h-80 bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/3" />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Your Therapist
            </span>
            <h1 className="font-serif text-5xl font-semibold text-white leading-tight mb-6">
              About Rob Clark, LPC
            </h1>
            <p className="text-forest-200 text-lg leading-relaxed">
              A licensed counselor whose personal journey through life-threatening illness
              shaped a unique understanding of what it truly means to build resilience.
            </p>
          </div>
        </div>
      </section>

      {/* ── Bio ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
          <Aos>
            <div className="sticky top-28">
              <div className="bg-forest-700 rounded-3xl p-10 text-white mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/3" aria-hidden />
                <p className="font-serif text-6xl font-bold text-amber-400 mb-3">RC</p>
                <p className="font-serif text-xl font-semibold mb-1">Rob Clark</p>
                <p className="text-forest-300 text-sm tracking-wide">Licensed Professional Counselor</p>
              </div>
              <div className="bg-offwhite rounded-2xl border border-gray-100 p-6">
                <h4 className="font-semibold text-forest-700 text-sm mb-4 uppercase tracking-wide">Credentials</h4>
                <ul className="flex flex-col gap-3">
                  {[
                    { abbr: 'LPC', label: 'Licensed Professional Counselor', state: 'Texas' },
                    { abbr: 'CBT', label: 'Beck Institute Trained', state: 'Philadelphia, PA' },
                    { abbr: "M'S", label: 'Marriage & Family Counseling', state: 'SBTS' },
                  ].map(c => (
                    <li key={c.abbr} className="flex items-center gap-4">
                      <span className="font-serif text-xl font-bold text-amber-500 w-10 shrink-0">{c.abbr}</span>
                      <div>
                        <p className="text-sm font-medium text-forest-700">{c.label}</p>
                        <p className="text-xs text-gray-400">{c.state}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Aos>

          <Aos delay={100}>
            <h2 className="font-serif text-3xl font-semibold text-forest-800 mb-6">
              Why I Became a Therapist
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              When I was 20 years old, I was diagnosed with Acute Myeloid Leukemia — one of the
              most aggressive forms of blood cancer. The doctors gave me a 30% chance of survival.
              What followed was a grueling period of chemotherapy and a bone marrow transplant,
              sustained by faith, family, and the support of close friends.
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              I made it. And that experience permanently changed how I see human suffering,
              recovery, and the incredible capacity people have to transform themselves under pressure.
              It also taught me that resilience isn&apos;t something you either have or don&apos;t —
              it&apos;s something you build, often in the hardest moments.
            </p>
            <p className="text-gray-600 leading-relaxed mb-5">
              That conviction is the foundation of everything I do. When you come to my office,
              you&apos;re working with someone who doesn&apos;t just understand resilience
              academically — I&apos;ve had to find it myself.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              I specialize in Cognitive Behavioral Therapy, advanced through training at The
              Beck Institute. My style is direct and goal-focused — I&apos;m not here to simply
              nod while you talk. I&apos;m here to help you make real, lasting change.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-md"
            >
              Schedule a Consultation
            </Link>
          </Aos>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-4xl mx-auto px-6">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest text-center mb-3">The Journey</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 text-center mb-4">Rob&apos;s Path</h2>
            <div className="divider mb-14" />
          </Aos>
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-forest-200" aria-hidden />
            <div className="flex flex-col gap-10">
              {timeline.map((t, i) => (
                <Aos key={t.title} delay={i * 80}>
                  <div className="flex gap-8 items-start">
                    <div className="shrink-0 w-32 text-right">
                      <span className="text-xs font-semibold text-amber-500 uppercase tracking-wide">{t.year}</span>
                    </div>
                    <div className="relative -translate-x-1 mt-0.5">
                      <div className="w-3 h-3 rounded-full bg-forest-700 border-2 border-white shadow-sm" />
                    </div>
                    <div className="pb-2">
                      <h3 className="font-serif text-lg font-semibold text-forest-700 mb-2">{t.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                </Aos>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Aos>
            <p className="text-amber-500 text-xs font-semibold uppercase tracking-widest text-center mb-3">How I Work</p>
            <h2 className="font-serif text-4xl font-semibold text-forest-800 text-center mb-4">Core Values</h2>
            <div className="divider mb-14" />
          </Aos>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Aos key={v.title} delay={i * 80}>
                <div className="card-hover bg-offwhite rounded-2xl p-7 border border-gray-100 text-center h-full">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-serif text-lg font-semibold text-forest-700 mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </Aos>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-forest-700 text-center">
        <Aos>
          <div className="max-w-xl mx-auto px-6">
            <h2 className="font-serif text-3xl font-semibold text-white mb-4">Ready to Work Together?</h2>
            <p className="text-forest-200 mb-8">Schedule a free consultation and let&apos;s see if we&apos;re a good fit.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
              Book a Free Consultation
            </Link>
          </div>
        </Aos>
      </section>
    </>
  )
}
