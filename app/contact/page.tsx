import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = { title: 'تواصل مع لقمان | وسيط عقاري في السعودية', description: 'تواصل مع فريق لقمان العقاري عبر واتساب أو البريد الإلكتروني.' }

export default function ContactPage() {
  return <main className='container-app section-pad'><div className='grid lg:grid-cols-5 rounded-3xl overflow-hidden shadow-card'><section className='lg:col-span-2 bg-brand-dark text-white p-8 space-y-4'><Image src='/images/logo.jpeg' alt='لقمان' width={90} height={90} /><h2 className='text-2xl font-bold'>بيانات التواصل المباشر</h2><p>واتساب: [يُضاف الرقم]</p><p>هاتف: [يُضاف الرقم]</p><p>البريد الإلكتروني: [يُضاف]</p></section><section className='lg:col-span-3 bg-white p-8'><h1 className='text-4xl font-bold mb-6'>نتشرف بتواصلك معنا</h1><div className='space-y-3'><input className='w-full border rounded-lg p-3' placeholder='اسمك الكريم'/><input className='w-full border rounded-lg p-3' placeholder='رقم جوالك (05XXXXXXXX)'/><input className='w-full border rounded-lg p-3' placeholder='بريدك الإلكتروني (اختياري)'/><textarea rows={5} className='w-full border rounded-lg p-3' placeholder='أخبرنا كيف يمكننا مساعدتك...'/><button className='bg-brand-primary text-brand-dark rounded-xl px-6 py-3 font-bold'>أرسل رسالتك</button></div></section></div></main>
}
