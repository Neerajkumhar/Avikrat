import { useEffect, useState, type RefObject } from 'react'

/**
 * Reveal-on-scroll, kept intentionally small.
 *
 * Pass a ref to the element you want to reveal; the hook returns the transition
 * classes to spread onto that element's `className`. The element starts faded
 * and translated, then settles once it crosses into the viewport. One observer
 * per element, disconnected on first intersection, so this costs nothing after
 * reveal.
 *
 * If the visitor prefers reduced motion (or the browser has no
 * IntersectionObserver), the element renders in its final state immediately and
 * no transition is applied — it must never flash in and get neutralised.
 */
export function useReveal<T extends Element>(ref: RefObject<T | null>) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
    shown ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
  }`
}
