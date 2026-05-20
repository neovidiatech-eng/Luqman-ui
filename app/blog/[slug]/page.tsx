import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { posts } from '@/lib/data'

const content: Record<string, { title: string; metaTitle: string; description: string; body: string[] }> = {
  'how-to-buy-property-in-saudi-arabia': { title: 'شراء عقارك في السعودية لأول مرة — دليل خطوة بخطوة', metaTitle: 'خطوات شراء عقار في السعودية لأول مرة — دليل 2025', description: 'هل تفكر في شراء أول عقار لك في السعودية؟ تعرّف على الخطوات الست الأساسية.', body: ['الخطوة الأولى — حدّد هدفك من العقار.', 'الخطوة الثانية — رتّب ميزانيتك ومصدر التمويل.', 'الخطوة الثالثة — اختر وسيطك العقاري بعناية.', 'الخطوة الرابعة — اقرأ العقد باهتمام.', 'الخطوة الخامسة — زر العقار بنفسك.', 'الخطوة السادسة — استلام العقار بعين خبير.'] },
  'common-mistakes-first-time-buyers': { title: 'أخطاء شائعة عند شراء أول عقار — تجنّبها قبل فوات الأوان', metaTitle: '7 أخطاء شائعة عند شراء أول عقار في السعودية | لقمان', description: 'تعرّف على أكثر الأخطاء شيوعاً عند شراء العقار في السعودية وكيف تتجنبها.', body: ['الخطأ الأول — الشراء بعاطفة لا بمنطق.', 'الخطأ الثاني — إهمال التحقق من ترخيص الوسيط.', 'الخطأ الثالث — الاعتماد على الصور فقط.', 'الخطأ الرابع — عدم قراءة العقد بدقة.', 'الخطأ الخامس — تجاوز الميزانية الحقيقية.', 'الخطأ السادس — اختيار الموقع بشكل عشوائي.', 'الخطأ السابع — التسرع في القرار تحت الضغط.'] }
}

export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })) }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const post = content[params.slug]; if (!post) return {}; return { title: post.metaTitle, description: post.description } }

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = content[params.slug]
  if (!post) return notFound()
  return <main className='container-app section-pad'><article className='max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-card'><h1 className='text-4xl font-bold mb-6'>{post.title}</h1>{post.body.map((x, i) => <p key={i} className='text-lg leading-relaxed mb-4'>{x}</p>)}</article></main>
}
