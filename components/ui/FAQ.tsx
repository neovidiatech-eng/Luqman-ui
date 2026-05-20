'use client'
import { useState } from 'react'

export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return <div className='space-y-3'>{items.map((it, i) => <div key={it.q} className={`border rounded-2xl p-4 transition-all ${open===i?'border-brand-primary':'border-gray-200'}`}><button className='w-full flex justify-between items-center text-right font-semibold' onClick={() => setOpen(open===i?null:i)}><span>{it.q}</span><span className={`transition-transform ${open===i?'rotate-45 text-brand-primary':''}`}>+</span></button><div className={`overflow-hidden transition-all duration-300 ${open===i?'max-h-40 mt-3 opacity-100':'max-h-0 opacity-0'}`}><p className='text-brand-muted'>{it.a}</p></div></div>)}</div>
}
