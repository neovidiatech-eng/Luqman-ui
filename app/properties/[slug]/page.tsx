import { properties } from '@/lib/data'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateStaticParams() { return properties.map((p) => ({ slug: p.slug })) }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const item = properties.find((p) => p.slug === params.slug); if (!item) return {}; return { title: `${item.name} في ${item.district}، ${item.city} — ${item.type} للبيع | لقمان`, description: `${item.type} للبيع في ${item.district}، ${item.city}. المساحة: ${item.area} م². السعر: ${item.price.toLocaleString('en-US')} ريال.` } }

export default function PropertyDetail({ params }: { params: { slug: string } }) {
  const item = properties.find((p) => p.slug === params.slug)
  if (!item) return notFound()
  return <main className='container-app section-pad grid lg:grid-cols-[1fr_360px] gap-8'><section className='space-y-6'><div className='h-[60vh] rounded-2xl bg-gradient-to-br from-brand-dark to-brand-accent'/><h1 className='text-4xl font-bold'>{item.name} — {item.type} في {item.city}</h1><p className='text-3xl text-brand-primary font-black'>{item.price.toLocaleString('en-US')} ريال</p><div className='grid grid-cols-2 md:grid-cols-4 gap-3'><div className='bg-white p-4 rounded-xl'>المساحة: {item.area} م²</div><div className='bg-white p-4 rounded-xl'>الغرف: {item.rooms}</div><div className='bg-white p-4 rounded-xl'>الحمامات: {item.baths}</div><div className='bg-white p-4 rounded-xl'>الطابق: {item.floor}</div></div></section><aside className='bg-white rounded-2xl p-6 shadow-gold h-fit lg:sticky lg:top-24'><h2 className='text-2xl font-bold mb-4'>تواصل معنا للاستفسار</h2><input className='w-full border rounded-lg p-2 mb-2' placeholder='اسمك الكريم'/><input className='w-full border rounded-lg p-2 mb-2' placeholder='رقم جوالك (05XXXXXXXX)'/><textarea className='w-full border rounded-lg p-2 mb-3' rows={4} placeholder='أخبرنا عن استفسارك'/><button className='w-full bg-brand-primary text-brand-dark font-bold rounded-xl py-2'>أرسل استفسارك</button></aside></main>
}
