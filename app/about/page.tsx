import type { Metadata } from 'next'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

export const metadata: Metadata = { title: 'عن لقمان | وسيط عقاري مرخص من هيئة العقار السعودية', description: 'تعرّف على لقمان، الوسيط العقاري المرخص بخبرة 15 عاماً ومبيعات تتجاوز 100 مليون ريال.' }

export default function AboutPage() {
  return <main><section className='bg-brand-dark text-white section-pad'><div className='container-app text-center'><p className='text-brand-primary'>من نحن</p><h1 className='text-5xl font-black'>لقمان — خبرة 15 عاماً في خدمتك</h1></div></section><section className='section-pad'><div className='container-app grid md:grid-cols-4 gap-6'><AnimatedCounter target={15} suffix='+' label='سنوات خبرة' /><AnimatedCounter target={100} suffix='M+' label='مبيعات موثقة' /><AnimatedCounter target={299} suffix='K' label='بداية الأسعار' /><AnimatedCounter target={6} suffix='' label='مدن رئيسية' /></div></section></main>
}
