import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'

export const metadata: Metadata = {
  title: { default: 'Resilience Counseling DFW | Dallas, TX', template: '%s | Resilience Counseling DFW' },
  description: 'Evidence-based CBT counseling, addiction recovery programs, and life coaching in Dallas, TX. Rob Clark, LPC — helping you build resilience and take charge of your life.',
  keywords: ['CBT therapy Dallas', 'counseling Dallas TX', 'addiction treatment Dallas', 'anxiety therapy Dallas', 'LPC Dallas', 'PTSD counseling Dallas'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
