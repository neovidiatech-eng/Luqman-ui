import type { Metadata } from 'next'
import { projects } from '@/lib/data'
import ProjectCard from '@/components/property/ProjectCard'

export const metadata: Metadata = { title: 'مشاريع عقارية استثمارية في السعودية — مجمعات ووحدات على الخارطة | لقمان', description: 'اكتشف أبرز المشاريع العقارية الاستثمارية في السعودية.' }

export default function ProjectsPage() {
  return <main className='container-app section-pad space-y-8'><h1 className='text-4xl md:text-5xl font-bold'>أبرز المشاريع العقارية في المملكة</h1><p className='text-lg text-brand-muted'>نوفر لك وصولاً حصرياً لمشاريع ذات نمو حقيقي وعوائد مجدية.</p><div className='grid md:grid-cols-2 gap-6'>{projects.map((p) => <ProjectCard key={p.slug} item={p} />)}</div></main>
}
