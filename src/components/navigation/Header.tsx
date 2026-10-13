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

  const handleCloseMenu = useCallback(() => setMenuOpen(false), [])
  const handleCloseSearch = useCallback(() => setSearchOpen(false), [])
  const handleOpenSearch = useCallback(() => setSearchOpen(true), [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <header
        data-theme="dark"
        className="sticky top-0 z-40 w-full border-b border-[#22283B] bg-[#050711]/90 backdrop-blur-xl"
      >
        {/*
         * Three intentional regions on one row: logo (start), primary nav
         * (centred track), actions (end). A grid rather than a single flex row
         * so the nav owns its own space and can never be pushed under the CTA.
         * `min-w-0` on the middle track lets it shrink instead of overflowing.
         */}
        <div className="mx-auto grid h-[72px] w-full max-w-[1400px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 sm:px-6 lg:px-8 xl:gap-5">
          {/* Left: brand */}
          <Link
            to="/"
            aria-label="AVIKRAT home"
            className="flex shrink-0 items-center justify-self-start transition-opacity duration-150 hover:opacity-90"
          >
            <Logo invert imgClassName="h-7 sm:h-8 md:h-9" />
          </Link>

          {/* Center: primary navigation (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 items-center justify-center gap-5 xl:flex 2xl:gap-8"
          >
            {navItems.map((item, index) => {
              const alignRight = index >= navItems.length - 1
              return (
                <div key={item.label} className="group relative shrink-0 py-2">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-150 ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className="h-3.5 w-3.5 shrink-0 text-white/45 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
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
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-navy-900 p-2 shadow-xl shadow-black/50">
                        {item.children.map((subItem) => (
                          <Link
                            key={subItem.label + subItem.to}
                            to={subItem.to}
                            className="group/sub flex flex-col rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/[0.05]"
                          >
                            <span className="text-sm font-medium text-white group-hover/sub:text-blue-200">
                              {subItem.label}
                            </span>
                            {subItem.description && (
                              <span className="mt-0.5 line-clamp-1 text-xs text-slate-400">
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
            <div className="hidden items-center gap-3 xl:flex xl:gap-4">
              <div className="h-6 w-px bg-white/15" aria-hidden="true" />

              <button
                type="button"
                onClick={handleOpenSearch}
                aria-label="Search AVIKRAT"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </button>

              {/* Try AVIKRAT Button with Wave Graphic */}
              <Link
                to={primaryCta.to}
                className="group relative inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-lg bg-gradient-to-r from-[#55A6FF] to-[#8657FF] pr-5 pl-5 text-white transition-[filter,box-shadow,transform] duration-150 hover:brightness-110 hover:shadow-[0_4px_18px_rgba(134,87,255,0.3)] active:scale-[0.98]"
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
            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={handleOpenSearch}
                aria-label="Search"
                className="hidden h-10 w-10 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:flex"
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
                className="flex h-10 w-10 items-center justify-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white"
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
