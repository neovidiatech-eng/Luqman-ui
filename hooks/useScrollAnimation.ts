'use client'
import { useEffect, useRef, useState } from 'react'

export function useScrollAnimation() {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current || visible) return
    const ob = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        ob.disconnect()
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' })
    ob.observe(ref.current)
    return () => ob.disconnect()
  }, [visible])
  return { ref, visible }
}
