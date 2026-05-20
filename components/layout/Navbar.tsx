import Image from 'next/image'
import Link from 'next/link'
import CTAButton from '@/components/ui/CTAButton'

export default function Navbar() {
  const links = [['/','الرئيسية'],['/properties','العقارات'],['/projects','المشاريع'],['/about','من نحن'],['/blog','المدونة'],['/contact','تواصل معنا']]
  return <header className='sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100'><nav className='container-app h-20 flex items-center justify-between gap-4'><Link href='/' className='flex items-center gap-3'><Image src='/images/logo.jpeg' alt='لقمان للتسويق العقاري' width={54} height={54}/><span className='font-bold'>لقمان</span></Link><div className='hidden md:flex items-center gap-6'>{links.map(l=><Link key={l[0]} href={l[0]} className='hover:text-brand-primary transition-colors'>{l[1]}</Link>)}</div><CTAButton href='/contact'>عقارك بضغطة زر</CTAButton></nav></header>
}
