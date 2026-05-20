import Link from 'next/link'

export default function PropertyCard({ item }: { item: any }) {
  return <article className='group rounded-2xl overflow-hidden bg-white shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300'><div className='h-52 bg-gradient-to-br from-brand-dark to-brand-accent relative'><span className='absolute top-3 right-3 bg-white/90 text-xs px-3 py-1 rounded-full'>{item.status}</span><div className='absolute bottom-3 right-3 left-3 text-white'><p className='text-sm'>{item.city} • {item.type}</p></div></div><div className='p-5 space-y-2'><h3 className='text-xl font-semibold'>{item.name}</h3><p className='text-brand-primary font-bold text-2xl'>{item.price.toLocaleString('en-US')} ريال</p><p className='text-brand-muted'>{item.area} م² • {item.rooms} غرفة</p><Link className='text-brand-accent font-semibold' href={`/properties/${item.slug}`}>عرض التفاصيل</Link></div></article>
}
