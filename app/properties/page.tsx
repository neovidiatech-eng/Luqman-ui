import type { Metadata } from 'next'
import { properties } from '@/lib/data'
import PropertyCard from '@/components/property/PropertyCard'
import SectionWrapper from '@/components/ui/SectionWrapper'

export const metadata: Metadata = {
  title: 'عقارات للبيع في السعودية — شقق وفلل وأراضي ومحلات | لقمان',
  description: 'تصفح مئات العقارات المتاحة في الرياض، جدة، مكة، الطائف، المدينة، الدمام.'
}

export default function PropertiesPage() {
  return <main className='container-app section-pad space-y-8'><h1 className='text-4xl md:text-5xl font-bold'>اكتشف عقارك المثالي في السعودية</h1><div className='grid lg:grid-cols-[300px_1fr] gap-8'><aside className='bg-white rounded-2xl shadow-card p-6 h-fit lg:sticky lg:top-24 space-y-3'><p className='text-xs tracking-widest text-brand-primary font-bold'>فلترة العقارات</p><select className='w-full border rounded-lg p-2'><option>اختر نوع العقار</option></select><select className='w-full border rounded-lg p-2'><option>اختر المدينة</option></select><button className='w-full bg-brand-primary text-brand-dark rounded-xl py-2 font-bold'>ابحث الآن</button></aside><section className='space-y-4'><p className='font-semibold'>عرض {properties.length} عقار</p><div className='grid md:grid-cols-2 xl:grid-cols-3 gap-6'>{properties.map((p)=><PropertyCard key={p.slug} item={p} />)}</div></section></div></main>
}
