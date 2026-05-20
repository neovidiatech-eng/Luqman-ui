export default function FeatureIcon({ icon, title, description }: { icon: string; title: string; description: string }) {
  return <article className='group rounded-2xl bg-white p-6 shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300'><div className='h-12 w-12 rounded-xl bg-brand-primary/10 text-2xl grid place-items-center group-hover:bg-brand-primary group-hover:text-white transition-all'>{icon}</div><h3 className='text-xl font-semibold mt-4'>{title}</h3><p className='text-brand-muted mt-2'>{description}</p></article>
}
