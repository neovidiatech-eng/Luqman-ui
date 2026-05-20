'use client'
import { ReactNode } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function SectionWrapper({ children, className = '', dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  const { ref, visible } = useScrollAnimation()
  return <section ref={ref} className={`section-pad ${dark ? 'bg-brand-dark text-white' : ''} ${visible ? 'animate-fade-up' : 'opacity-0'} ${className}`}>{children}</section>
}
