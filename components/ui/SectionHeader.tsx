export default function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return <div className='text-center space-y-4 mb-10'><p className='text-sm font-bold tracking-widest text-brand-primary'>{eyebrow}</p><h2 className='text-2xl md:text-3xl font-bold'>{title}</h2>{subtitle && <p className='text-brand-muted max-w-3xl mx-auto'>{subtitle}</p>}<div className='w-24 h-1 bg-brand-primary mx-auto rounded-full'/></div>
}
