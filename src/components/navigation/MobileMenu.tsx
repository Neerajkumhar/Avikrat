import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { X, Search, ChevronDown, ArrowRight } from 'lucide-react'
import { brand } from '../../data/brand'
import { navItems, primaryCta } from '../../data/navigation'
import { Logo } from '../../assets/logo/Logo'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  onOpenSearch?: () => void
}

export function MobileMenu({ open, onClose, onOpenSearch }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input',
      )

      if (!focusable || focusable.length === 0) {
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  const toggleSection = (label: string) => {
    setExpandedSection((prev) => (prev === label ? null : label))
  }

  return createPortal(
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        id="mobile-navigation"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed top-0 right-0 h-full w-full sm:w-[280px] md:w-[320px] lg:w-[400px] overflow-y-auto border-l border-black/10 bg-white/[0.92] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-transform"
      >
        <div className="flex items-center justify-between">
          <Link to="/" onClick={onClose} aria-label="AVIKRAT home">
            <Logo imgClassName="h-7 sm:h-8" />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-text-primary/70 hover:bg-black/5 hover:text-text-primary transition-colors"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-1 font-mono text-xs text-text-muted">{brand.tagline}</p>

        {/* Quick Search Button */}
        {onOpenSearch && (
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenSearch()
            }}
            className="mt-5 flex w-full items-center gap-2.5 rounded-xl border border-black/10 bg-white/[0.6] px-3.5 py-2.5 text-sm text-text-primary hover:bg-black/5 transition-colors"
          >
            <Search className="h-4 w-4 text-text-secondary" />
            <span>Search AVIKRAT...</span>
            <kbd className="ml-auto text-[11px] font-mono text-text-muted bg-black/5 px-1.5 py-0.5 rounded border border-black/10">
              ⌘K
            </kbd>
          </button>
        )}

        {/* Nav Items */}
        <nav aria-label="Mobile" className="mt-5">
          <ul className="divide-y divide-black/10">
            {navItems.map((item) => {
              const hasChildren = item.children && item.children.length > 0
              const isExpanded = expandedSection === item.label

              return (
                <li key={item.label} className="py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="flex-1 py-2 text-base font-medium text-text-primary/90 hover:text-text-primary"
                    >
                      {item.label}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() => toggleSection(item.label)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="p-2 text-text-primary/50 hover:text-text-primary"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Submenu */}
                  {hasChildren && isExpanded && (
                    <ul className="mb-2 ml-3 space-y-1 border-l border-black/10 pl-3">
                      {item.children?.map((sub) => (
                        <li key={sub.label + sub.to}>
                          <Link
                            to={sub.to}
                            onClick={onClose}
                            className="block py-1.5 text-sm text-text-secondary hover:text-text-primary"
                          >
                            <span className="font-medium">{sub.label}</span>
                            {sub.description && (
                              <span className="block text-xs text-text-muted mt-0.5">
                                {sub.description}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Try AVIKRAT Button with Wave Motif */}
        <div className="mt-6 pt-4 border-t border-black/10">
          <Link
            to={primaryCta.to}
            onClick={onClose}
            className="relative group overflow-hidden flex w-full items-center justify-center rounded-lg bg-text-primary px-5 py-3.5 text-sm font-medium text-text-inverse shadow-lg shadow-black/25 active:scale-[0.99] transition-all hover:bg-black hover:shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
          >
            <span className="relative z-10 flex items-center gap-2 font-medium">
              <span className="font-display uppercase tracking-[0.18em] text-xs">{primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </span>

            {/* Wave motif */}
            <svg
              className="pointer-events-none absolute right-0 bottom-0 h-full w-28 overflow-hidden select-none"
              viewBox="0 0 110 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M10 24 C 32 24, 52 23, 68 14 C 78 8, 88 3, 98 0"
                stroke="white"
                strokeOpacity="0.32"
                strokeWidth="1.2"
              />
              <path
                d="M16 27 C 37 27, 56 26, 72 17 C 82 11, 92 6, 104 3"
                stroke="white"
                strokeOpacity="0.26"
                strokeWidth="1.2"
              />
              <path
                d="M22 30 C 43 30, 60 29, 76 21 C 86 15, 96 10, 108 7"
                stroke="white"
                strokeOpacity="0.2"
                strokeWidth="1.2"
              />
              <path
                d="M28 33 C 48 33, 64 32, 80 25 C 90 19, 99 15, 110 12"
                stroke="white"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
              <path
                d="M34 36 C 54 36, 68 35, 84 29 C 94 23, 102 19, 110 17"
                stroke="white"
                strokeOpacity="0.12"
                strokeWidth="1.2"
              />
              <path
                d="M40 39 C 60 39, 72 38, 88 33 C 97 28, 105 24, 110 22"
                stroke="white"
                strokeOpacity="0.08"
                strokeWidth="1.2"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  )
}
