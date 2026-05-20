import Link from 'next/link'

export default function StickyWhatsAppButton() {
  return <div className='fixed bottom-6 left-6 z-50'><p className='mb-2 bg-brand-dark text-white text-xs px-3 py-1 rounded-full'>عقارك بضغطة زر</p><Link href='/contact' className='relative h-14 w-14 rounded-full bg-brand-accent text-white grid place-items-center shadow-gold'>واتس<span className='absolute inset-0 rounded-full border-2 border-brand-accent animate-pulseRing'/></Link></div>
}
