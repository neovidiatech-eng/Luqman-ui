import type { Metadata } from 'next'
import { Cairo, Tajawal } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StickyWhatsAppButton from '@/components/ui/StickyWhatsAppButton'

const cairo = Cairo({ subsets: ['arabic'], variable: '--font-cairo' })
const tajawal = Tajawal({ subsets: ['arabic'], variable: '--font-tajawal', weight: ['300', '400', '500', '700'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://luqman.sa'),
  title: { default: 'لقمان للتسويق العقاري', template: '%s | لقمان' },
  description: 'لقمان وسيط عقاري مرخص بخبرة أكثر من 15 عاماً داخل المملكة.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='ar' dir='rtl' className={`${cairo.variable} ${tajawal.variable}`}>
      <body>
        <Navbar />
        <div className='animate-fade-in'>{children}</div>
        <Footer />
        <StickyWhatsAppButton />
      </body>
    </html>
  )
}
