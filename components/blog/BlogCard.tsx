import Link from 'next/link'

export default function BlogCard({ post }: { post: any }) {
  return <article className='group rounded-2xl overflow-hidden bg-white shadow-card hover:shadow-hover transition-all'><div className='h-48 bg-gradient-to-b from-brand-dark to-brand-accent relative'><span className='absolute top-3 right-3 bg-brand-primary px-3 py-1 text-xs rounded-full'>{post.category}</span></div><div className='p-5'><p className='text-sm text-brand-muted mb-2'>{post.date}</p><h3 className='text-xl font-semibold group-hover:text-brand-primary transition-colors'>{post.title}</h3><p className='text-brand-muted mt-2'>{post.excerpt}</p><Link href={`/blog/${post.slug}`} className='text-brand-accent font-semibold mt-3 inline-block'>اقرأ المقالة كاملة</Link></div></article>
}
