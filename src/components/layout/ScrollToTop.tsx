import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Restores scroll on navigation.
 *
 * `pathname` rather than `location.key` on purpose: an in-page anchor change
 * replaces the key too, and resetting scroll there would fight the browser's
 * own jump to the fragment. Keying on pathname keeps hash navigation working
 * while still resetting between pages.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
