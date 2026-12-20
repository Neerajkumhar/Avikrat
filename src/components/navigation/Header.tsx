import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Search, ChevronDown, ArrowRight } from 'lucide-react'
import { navItems, primaryCta } from '../../data/navigation'
import { Logo } from '../../assets/logo/Logo'
import { MobileMenu } from './MobileMenu'
import { SearchModal } from './SearchModal'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleCloseMenu = useCallback(() => setMenuOpen(false), [])
  const handleCloseSearch = useCallback(() => setSearchOpen(false), [])
  const handleOpenSearch = useCallback(() => setSearchOpen(true), [])

  /*
   * Glass navigation bar. When the page sits at the top the bar is a light,
   * translucent sheet over whatever is behind it; once the user scrolls it
   * turns more opaque so the content passing underneath stays legible — the
   * same behaviour Apple uses across its own navigation bars.
   */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClassName = `sticky top-0 z-40 w-full border-b ${
    scrolled
      ? 'border-black/10 bg-white/[0.92] shadow-[0_4px_16px_rgba(0,0,0,0.08)] backdrop-blur-[20px]'
      : 'border-border-glass bg-glass-bg backdrop-blur-xl'
  }`

  return (
    <>
      <header className={headerClassName}>
        {/*
         * Three intentional regions on one row: logo (start), primary nav
         * (centred track), actions (end). A grid rather than a single flex row
         * so the nav owns its own space and can never be pushed under the CTA.
         * `min-w-0` on the middle track lets it shrink instead of overflowing.
         */}
        <div className="mx-auto grid h-[64px] sm:h-[72px] w-full max-w-[1400px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-3 lg:gap-5 xl:gap-5 px-4 sm:px-5 md:px-6 lg:px-8">
          {/* Left: brand */}
          <Link
            to="/"
            aria-label="AVIKRAT home"
            className="flex shrink-0 items-center justify-self-start transition-opacity duration-150 hover:opacity-90"
          >
            <Logo imgClassName="h-6 sm:h-7 md:h-8" />
          </Link>

          {/* Center: primary navigation (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex items-center justify-center gap-4 lg:flex lg:gap-5 xl:gap-8"
          >
            {navItems.map((item, index) => {
              const alignRight = index >= navItems.length - 1
              return (
                <div key={item.label} className="group relative shrink-0 py-2">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-150 ${
                        isActive
                          ? 'text-text-primary'
                          : 'text-text-primary/80 hover:text-text-primary'
                      }`
                    }
                  >
                    <span className="whitespace-nowrap">{item.label}</span>
                    <ChevronDown
                      className="h-3.5 w-3.5 shrink-0 text-text-primary/40 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </NavLink>

                  {item.children && item.children.length > 0 && (
                    <div
                      className={`invisible absolute top-full w-72 translate-y-1 pt-2 pointer-events-none opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 z-50 ${
                        alignRight ? 'right-0' : 'left-1/2 -translate-x-1/2'
                      }`}
                    >
                      <div className="overflow-hidden rounded-[20px] border border-black/10 bg-white/[0.88] p-2 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
                        {item.children.map((subItem) => (
                          <Link
                            key={subItem.label + subItem.to}
                            to={subItem.to}
                            className="group/sub flex flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-black/5"
                          >
                            <span className="text-sm font-medium text-text-primary group-hover/sub:text-accent">
                              {subItem.label}
                            </span>
                            {subItem.description && (
                              <span className="mt-0.5 line-clamp-1 text-xs text-text-secondary">
                                {subItem.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Right: desktop actions + mobile controls (mutually exclusive) */}
          <div className="flex items-center justify-self-end gap-2">
            {/* Desktop actions */}
            <div className="hidden items-center gap-2 lg:flex lg:gap-3 xl:gap-4">
              <div className="h-6 w-px bg-black/10" aria-hidden="true" />

              <button
                type="button"
                onClick={handleOpenSearch}
                aria-label="Search AVIKRAT"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-primary/80 transition-colors hover:bg-black/5 hover:text-text-primary"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </button>

              {/* Side nav button — opens the side drawer menu on all screen sizes */}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open side navigation menu"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-primary/80 transition-colors hover:bg-black/5 hover:text-text-primary"
              >
                <Menu size={20} aria-hidden="true" />
              </button>

              {/* Try AVIKRAT Button with Wave Graphic */}
              <Link
                to={primaryCta.to}
                className="group relative inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-lg bg-text-primary px-5 pl-5 text-text-inverse transition-[filter,box-shadow,transform] duration-150 hover:bg-black hover:shadow-[0_4px_18px_rgba(0,0,0,0.25)] active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className="font-display uppercase tracking-[0.18em] text-xs">
                    {primaryCta.label}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>

                {/* Exact wave contour lines matching the AVIKRAT mark */}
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

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={handleOpenSearch}
                aria-label="Search"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-text-primary/80 transition-colors hover:bg-black/5 hover:text-text-primary"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-text-primary/80 transition-colors hover:bg-black/5 hover:text-text-primary"
              >
                <Menu size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu
        open={menuOpen}
        onClose={handleCloseMenu}
        onOpenSearch={handleOpenSearch}
      />

      {/* Interactive Search Modal */}
      <SearchModal
        open={searchOpen}
        onClose={handleCloseSearch}
      />
    </>
  )
}
