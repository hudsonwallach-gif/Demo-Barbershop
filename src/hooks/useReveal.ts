import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'

export function useReveal<T extends Element = HTMLDivElement>(delay = 0) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return {
    ref: ref as RefObject<T>,
    style: { '--reveal-delay': `${delay}ms` } as CSSProperties,
    className: visible ? 'reveal reveal--in' : 'reveal',
  }
}
