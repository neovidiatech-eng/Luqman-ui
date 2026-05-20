import Link from 'next/link'

export default function ProjectCard({ item }: { item: any }) {
  return <article className='group rounded-2xl overflow-hidden bg-white shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300'><div className='aspect-video bg-gradient-to-br from-brand-accent to-brand-dark p-4 text-white flex items-end'><div><p className='text-sm'>مشروع حصري</p><h3 className='text-xl font-bold'>{item.name}</h3></div></div><div className='p-5 space-y-2'><p>{item.city} • {item.units} وحدة</p><div className='h-2 bg-gray-100 rounded-full overflow-hidden'><div className='h-full bg-brand-primary w-2/3'/></div><p className='text-brand-primary font-bold'>يبدأ من {item.start} ريال</p><Link href={`/projects/${item.slug}`} className='text-brand-accent font-semibold'>تفاصيل المشروع</Link></div></article>
}
