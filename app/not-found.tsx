import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-offwhite text-center px-6 pt-20">
      <div className="max-w-lg">
        <p className="font-serif text-8xl font-bold text-forest-100 mb-4">404</p>
        <h1 className="font-serif text-3xl font-semibold text-forest-800 mb-4">Page Not Found</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">That page doesn&apos;t exist. Let&apos;s get you back on track.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-white font-medium px-7 py-3.5 rounded-full transition-colors">
          Return Home
        </Link>
      </div>
    </section>
  )
}
