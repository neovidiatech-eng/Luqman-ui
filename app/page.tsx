import SectionWrapper from '@/components/ui/SectionWrapper'
import SectionHeader from '@/components/ui/SectionHeader'
import CTAButton from '@/components/ui/CTAButton'
import FeatureIcon from '@/components/ui/FeatureIcon'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import FAQ from '@/components/ui/FAQ'
import BlogCard from '@/components/blog/BlogCard'
import { faqs, posts } from '@/lib/data'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'لقمان للعقارات | وسيط مرخص لشراء العقارات بالتقسيط في السعودية',
  description: 'لقمان وسيط عقاري مرخص من هيئة العقار السعودية بخبرة أكثر من 15 عاماً.'
}

export default function HomePage() {
  return <main>
    <section className='min-h-screen bg-gradient-to-b from-brand-dark to-[#102b22] text-white relative overflow-hidden'>
      <div className='container-app pt-28 pb-20'>
        <p className='text-brand-primary font-bold mb-4'>وسيط عقاري مرخص · 15+ سنة خبرة</p>
        <h1 className='text-5xl md:text-7xl font-black tracking-tight'>نوفّر عليك الحيرة</h1>
        <p className='text-xl text-white/80 mt-4 max-w-2xl'>امتلك عقارك بسهولة مع وسيط عقاري ذو خبرة تتجاوز 15 عاماً داخل المملكة</p>
        <div className='flex flex-wrap gap-4 mt-8'><CTAButton href='/properties'>تصفح العقارات</CTAButton><CTAButton href='/contact' variant='outline'>تواصل معنا</CTAButton></div>
      </div>
    </section>
    <SectionWrapper dark>
      <div className='container-app grid md:grid-cols-3 gap-6'><AnimatedCounter target={15} suffix='+' label='عاماً من الخبرة' /><AnimatedCounter target={100} suffix='M+' label='ريال مبيعات موثقة' /><AnimatedCounter target={299} suffix='K' label='ريال بداية الأسعار' /></div>
    </SectionWrapper>
    <SectionWrapper><div className='container-app'><SectionHeader eyebrow='ما يميز لقمان' title='لماذا يختار العملاء لقمان؟' /><div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>{[['🔍','خيارات تناسب احتياجك'],['📍','مواقع مختارة بعناية'],['💳','حلول دفع مريحة'],['🏆','خبرة عقارية موثوقة']].map((i)=><FeatureIcon key={i[1]} icon={i[0]} title={i[1]} description='نقدّم لك خيارات موثوقة تناسب احتياجك وميزانيتك.' />)}</div></div></SectionWrapper>
    <SectionWrapper><div className='container-app'><SectionHeader eyebrow='الأسئلة الشائعة' title='أسئلة يسألها كثيرون — إجاباتنا دائماً واضحة' /><div className='max-w-4xl mx-auto'><FAQ items={faqs} /></div></div></SectionWrapper>
    <SectionWrapper className='bg-white'><div className='container-app'><SectionHeader eyebrow='من مدونة لقمان' title='معرفة عقارية تنفعك' /><div className='grid md:grid-cols-3 gap-6'>{posts.map((p)=><BlogCard key={p.slug} post={p} />)}</div></div></SectionWrapper>
  </main>
}
