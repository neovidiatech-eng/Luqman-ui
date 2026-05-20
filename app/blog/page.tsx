import type { Metadata } from 'next'
import { posts } from '@/lib/data'
import BlogCard from '@/components/blog/BlogCard'

export const metadata: Metadata = { title: 'مدونة لقمان العقارية | نصائح ومعلومات عن العقارات في السعودية', description: 'اقرأ أحدث المقالات العقارية من لقمان.' }

export default function BlogPage() {
  return <main className='container-app section-pad space-y-8'><div className='text-center'><h1 className='text-4xl md:text-5xl font-bold'>مدونة لقمان — معرفة عقارية تنفعك</h1><p className='text-brand-muted mt-3'>مقالات إثرائية متنوعة عن العقارات بالمملكة</p></div><div className='grid md:grid-cols-3 gap-6'>{posts.map((post)=><BlogCard key={post.slug} post={post} />)}</div></main>
}
