'use client'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useCountUp } from '@/hooks/useCountUp'

export default function AnimatedCounter({ target, suffix = '', label }: { target: number; suffix?: string; label: string }) {
  const { ref, visible } = useScrollAnimation()
  const value = useCountUp(target, 2000, visible)
  return <div ref={ref as any} className='text-center space-y-2'><p className='font-black text-5xl md:text-6xl text-brand-primary'>{value}{suffix}</p><p className='text-sm tracking-widest text-white/70'>{label}</p></div>
}
