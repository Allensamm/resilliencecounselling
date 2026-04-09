'use client'
import Link from 'next/link'
import Aos from '@/components/Aos'


const posts = [
  {
    slug: '#',
    category: 'CBT',
    title: '3 CBT Techniques You Can Use Right Now to Manage Anxiety',
    excerpt: 'Cognitive Behavioral Therapy isn\'t just something that happens in a therapist\'s office — these tools are meant to be used in real life. Here are three you can try today.',
    date: 'March 12, 2025',
    readTime: '5 min read',
  },
  {
    slug: '#',
    category: 'Resilience',
    title: 'What Cancer Taught Me About the Human Capacity to Recover',
    excerpt: 'When I was 20, doctors gave me a 30% chance of survival. What happened next shaped my entire understanding of resilience — and my approach to therapy.',
    date: 'February 28, 2025',
    readTime: '7 min read',
  },
  {
    slug: '#',
    category: 'Addiction',
    title: 'Outpatient vs. Inpatient Rehab: Which Is Right for You?',
    excerpt: 'The choice between outpatient and inpatient addiction treatment depends on many factors. Here\'s how to think through the decision honestly.',
    date: 'February 10, 2025',
    readTime: '6 min read',
  },
  {
    slug: '#',
    category: 'Depression',
    title: 'Behavioral Activation: The Depression Technique Most People Haven\'t Heard Of',
    excerpt: 'Depression convinces you that nothing is worth doing. Behavioral activation flips the script — and the research behind it is compelling.',
    date: 'January 20, 2025',
    readTime: '5 min read',
  },
  {
    slug: '#',
    category: "Men's Issues",
    title: 'Why Men Avoid Therapy — And Why That\'s Changing',
    excerpt: 'For a long time, the narrative around men and mental health was one of avoidance. Something is shifting. Here\'s what I\'m seeing.',
    date: 'January 5, 2025',
    readTime: '4 min read',
  },
  {
    slug: '#',
    category: 'PTSD',
    title: 'Understanding Trauma Triggers: A CBT Perspective',
    excerpt: 'Trauma triggers can feel random and overwhelming — but they follow patterns. Understanding those patterns is the first step toward defusing them.',
    date: 'December 15, 2024',
    readTime: '6 min read',
  },
]

const categories = ['All', 'CBT', 'Anxiety', 'Depression', 'Addiction', 'PTSD', 'Resilience', "Men's Issues"]

export default function BlogPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-32 pb-20 bg-forest-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/3 pointer-events-none" aria-hidden />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Insights & Resources
            </span>
            <h1 className="font-serif text-5xl font-semibold text-white leading-tight mb-6">Blog</h1>
            <p className="text-forest-200 text-lg leading-relaxed">
              Practical mental health insights, CBT techniques, and honest conversations
              about resilience — from the therapy room to real life.
            </p>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((c, i) => (
              <button
                key={c}
                className={`text-sm px-5 py-2 rounded-full font-medium transition-colors ${
                  i === 0
                    ? 'bg-forest-700 text-white'
                    : 'bg-offwhite text-gray-600 hover:bg-mist border border-gray-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Posts ── */}
      <section className="py-20 bg-offwhite">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-7">
            {posts.map((p, i) => (
              <Aos key={p.title} delay={i * 70}>
                <article className="card-hover bg-white rounded-2xl border border-gray-100 overflow-hidden h-full flex flex-col">
                  <div className="bg-gradient-to-br from-forest-700 to-forest-600 h-40 flex items-end p-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 bg-black/20 px-3 py-1 rounded-full">
                      {p.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span>{p.date}</span>
                      <span>·</span>
                      <span>{p.readTime}</span>
                    </div>
                    <h2 className="font-serif text-lg font-semibold text-forest-800 mb-3 leading-snug">{p.title}</h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">{p.excerpt}</p>
                    <Link href={p.slug} className="text-forest-700 font-semibold text-sm hover:text-forest-800 transition-colors">
                      Read more →
                    </Link>
                  </div>
                </article>
              </Aos>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-20 bg-white text-center">
        <Aos>
          <div className="max-w-xl mx-auto px-6">
            <h2 className="font-serif text-3xl font-semibold text-forest-800 mb-4">Stay in the Loop</h2>
            <p className="text-gray-500 mb-6">New articles on mental health, CBT, and resilience — delivered to your inbox.</p>
            <form className="flex gap-3 max-w-sm mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="field flex-1 border border-gray-200 rounded-full px-5 py-3 text-sm bg-offwhite text-gray-800 placeholder-gray-400"
              />
              <button type="submit" className="bg-forest-700 hover:bg-forest-800 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </Aos>
      </section>
    </>
  )
}
