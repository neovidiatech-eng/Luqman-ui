import Link from 'next/link'

export default function CTAButton({ href, children, variant = 'primary' }: { href: string; children: React.ReactNode; variant?: 'primary' | 'outline' | 'ghost' }) {
  const base = 'transition-all duration-300 ease-in-out rounded-xl px-5 py-3 font-bold inline-flex items-center gap-2 hover:scale-[1.02]'
  const cls = variant === 'primary' ? `${base} bg-brand-primary text-brand-dark hover:brightness-110` : variant === 'outline' ? `${base} border border-brand-primary text-brand-primary` : `${base} text-brand-primary`
  return <Link href={href} className={cls}>{children}</Link>
}
