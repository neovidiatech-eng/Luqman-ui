import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects } from '@/lib/data'

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })) }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const p = projects.find((x) => x.slug === params.slug); if (!p) return {}; return { title: `${p.name} في ${p.city} — ${p.units} وحدة | لقمان`, description: `مشروع ${p.name} في ${p.city} — ${p.units} وحدة متاحة بأسعار تبدأ من ${p.start} ريال.` } }

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug)
  if (!p) return notFound()
  return <main className='container-app section-pad space-y-6'><div className='h-[45vh] rounded-2xl bg-gradient-to-br from-brand-dark to-brand-primary'/><h1 className='text-4xl font-bold'>{p.name}</h1><p>{p.city} • {p.units} وحدة • {p.status}</p><h2 className='text-2xl font-bold'>جدول الوحدات المتاحة</h2><div className='overflow-auto rounded-2xl bg-white shadow-card'><table className='w-full'><thead><tr className='bg-brand-light'><th className='p-3'>نوع الوحدة</th><th className='p-3'>المساحة</th><th className='p-3'>السعر</th><th className='p-3'>الحالة</th></tr></thead><tbody><tr><td className='p-3'>شقة</td><td className='p-3'>140 م²</td><td className='p-3'>{p.start}</td><td className='p-3 text-green-700'>متاح</td></tr></tbody></table></div><h2 className='text-2xl font-bold'>خطة الدفع</h2><p>{p.plan}</p></main>
}
