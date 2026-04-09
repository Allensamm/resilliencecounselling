'use client'
import { useState } from 'react'
import Aos from '@/components/Aos'

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', service:'', format:'', message:'' })
  const [errors, setErrors] = useState<Partial<typeof form>>({})
  const [sent, setSent] = useState(false)

  function validate() {
    const e: Partial<typeof form> = {}
    if (!form.name.trim())   e.name = 'Name is required.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required.'
    if (!form.message.trim()) e.message = 'Please describe what you need.'
    return e
  }

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name as keyof typeof errors]) setErrors({ ...errors, [e.target.name]: undefined })
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSent(true)
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="pt-32 pb-20 bg-forest-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-forest-600 rounded-full opacity-40 translate-x-1/3 -translate-y-1/3 pointer-events-none" aria-hidden />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              Start Here
            </span>
            <h1 className="font-serif text-5xl font-semibold text-white leading-tight mb-6">Get in Touch</h1>
            <p className="text-forest-200 text-lg leading-relaxed">
              Ready to take the first step? Reach out below or call directly — we&apos;ll
              respond within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-12">
          {/* Form */}
          <div className="md:col-span-3">
            <Aos>
              <h2 className="font-serif text-2xl font-semibold text-forest-800 mb-6">Send a Message</h2>
            </Aos>
            {sent ? (
              <Aos>
                <div className="bg-mist rounded-2xl p-10 text-center border border-forest-100">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-serif text-2xl font-semibold text-forest-800 mb-3">Message Sent</h3>
                  <p className="text-gray-500 leading-relaxed mb-6">
                    Thanks {form.name.split(' ')[0]}! I&apos;ll be in touch within one business day.
                  </p>
                  <button onClick={() => { setSent(false); setForm({ name:'',email:'',phone:'',service:'',format:'',message:'' }) }} className="text-forest-700 underline text-sm">
                    Send another message
                  </button>
                </div>
              </Aos>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name <span className="text-amber-500">*</span></label>
                    <input type="text" name="name" value={form.name} onChange={onChange} placeholder="John Smith"
                      className={`field w-full border rounded-xl px-4 py-3 text-sm bg-offwhite text-gray-800 placeholder-gray-400 transition ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-amber-500">*</span></label>
                    <input type="email" name="email" value={form.email} onChange={onChange} placeholder="john@example.com"
                      className={`field w-full border rounded-xl px-4 py-3 text-sm bg-offwhite text-gray-800 placeholder-gray-400 transition ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
                  <input type="tel" name="phone" value={form.phone} onChange={onChange} placeholder="(214) 555-0100"
                    className="field w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-offwhite text-gray-800 placeholder-gray-400 transition" />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Area of Interest</label>
                    <select name="service" value={form.service} onChange={onChange}
                      className="field w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-offwhite text-gray-700 transition">
                      <option value="">Select a service…</option>
                      <option>CBT Therapy</option>
                      <option>Anxiety Counseling</option>
                      <option>Depression Counseling</option>
                      <option>PTSD / Trauma</option>
                      <option>Addiction Recovery Program</option>
                      <option>Life Coaching</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Format</label>
                    <select name="format" value={form.format} onChange={onChange}
                      className="field w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-offwhite text-gray-700 transition">
                      <option value="">Select format…</option>
                      <option>In-Person (Dallas)</option>
                      <option>Telehealth / Video</option>
                      <option>Phone Session</option>
                      <option>No preference</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">What brings you here? <span className="text-amber-500">*</span></label>
                  <textarea name="message" value={form.message} onChange={onChange} rows={5}
                    placeholder="Tell me a bit about what you're dealing with or what you're looking for…"
                    className={`field w-full border rounded-xl px-4 py-3 text-sm bg-offwhite text-gray-800 placeholder-gray-400 transition resize-none ${errors.message ? 'border-red-400' : 'border-gray-200'}`} />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <p className="text-xs text-gray-400 -mt-1">All information is confidential and protected.</p>

                <button type="submit" className="self-start bg-forest-700 hover:bg-forest-800 text-white font-semibold px-8 py-3.5 rounded-full transition-colors shadow-md">
                  Send Message →
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <Aos delay={100}>
              <div className="bg-offwhite rounded-2xl border border-gray-100 p-7">
                <h3 className="font-serif text-lg font-semibold text-forest-800 mb-5">Contact Details</h3>
                <ul className="flex flex-col gap-4 text-sm text-gray-600">
                  <li>
                    <p className="font-medium text-forest-700 mb-1">Phone</p>
                    <a href="tel:2149070089" className="hover:text-forest-700 transition-colors">(214) 907-0089</a>
                  </li>
                  <li>
                    <p className="font-medium text-forest-700 mb-1">Office</p>
                    <address className="not-italic leading-relaxed">4514 Cole Ave #200<br/>Dallas, TX 75205</address>
                  </li>
                </ul>
              </div>
            </Aos>

            <Aos delay={150}>
              <div className="bg-offwhite rounded-2xl border border-gray-100 p-7">
                <h3 className="font-serif text-lg font-semibold text-forest-800 mb-5">Hours</h3>
                <ul className="flex flex-col gap-3 text-sm">
                  {[
                    ['Monday', '9am – 6pm', true],
                    ['Tuesday', 'By Appt', true],
                    ['Wednesday', '9am – 6pm', true],
                    ['Thursday', '9am – 6pm', true],
                    ['Friday', '9am – 5pm', true],
                    ['Saturday', 'Closed', false],
                    ['Sunday', 'Closed', false],
                  ].map(([day, hrs, open]) => (
                    <li key={String(day)} className="flex justify-between">
                      <span className="font-medium text-gray-700">{day}</span>
                      <span className={open ? 'text-forest-600 font-medium' : 'text-gray-400'}>{hrs}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Aos>

            <Aos delay={200}>
              <div className="bg-forest-700 rounded-2xl p-7 text-white">
                <h3 className="font-serif text-lg font-semibold mb-3">Free Consultation</h3>
                <p className="text-forest-200 text-sm leading-relaxed mb-4">
                  Not sure if therapy or our program is right for you? A free 15-minute call costs you nothing.
                </p>
                <a href="tel:2149070089" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors">
                  Call Now
                </a>
              </div>
            </Aos>
          </div>
        </div>
      </section>

      {/* ── Map placeholder ── */}
      <section className="h-56 bg-mist relative overflow-hidden flex items-center justify-center flex-col gap-3 text-forest-700">
        <span className="text-4xl">📍</span>
        <p className="font-semibold">4514 Cole Ave #200, Dallas, TX 75205</p>
        <a href="https://maps.google.com/?q=4514+Cole+Ave+%23200+Dallas+TX+75205" target="_blank" rel="noopener noreferrer"
          className="text-sm text-amber-500 underline hover:text-amber-600">
          Open in Google Maps →
        </a>
      </section>
    </>
  )
}
