import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { footerGroups } from '../../data/navigation'
import { contact } from '../../data/contact'
import { Logo } from '../../assets/logo/Logo'
import { GitHub, Linkedin, HuggingFace } from 'lucide-react'

const SOCIAL_ICONS: Record<string, typeof GitHub> = {
  linkedin: Linkedin,
  github: GitHub,
  'hugging face': HuggingFace,
}

/**
 * Footer.
 *
 * Rides the same navy ground as the section above it, lifted by one step and
 * separated by a single hairline, so it reads as the close of the page rather
 * than a second site. The logo is inverted: it sits on dark now.
 */
export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="border-t border-white/[0.06] bg-navy-900 text-white"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-x-10 gap-y-12 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400 text-pretty">
              {brand.positioning}
            </p>
            <p className="mt-6 font-deva text-sm text-white/45">{brand.tagline}</p>

            {contact.email && (
              <div className="mt-8">
                <p className="font-display uppercase tracking-[0.24em] text-[10px] text-white/55 mb-3">
                  Contact
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-slate-400 transition-colors duration-150 hover:text-blue-300"
                >
                  {contact.email}
                </a>
              </div>
            )}

            {contact.profiles.length > 0 && (
              <div className="mt-6 flex gap-3">
                {contact.profiles.map((profile) => {
                  const Icon = SOCIAL_ICONS[
                    profile.label.toLowerCase().includes('linkedin')
                      ? 'linkedin'
                      : profile.label.toLowerCase().includes('github')
                        ? 'github'
                        : 'hugging face'
                  ] || GitHub
                  return (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:bg-white/[0.12] hover:text-white"
                      aria-label={profile.label}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="lg:col-span-2"
            >
              <h2 className="font-display uppercase tracking-[0.24em] text-[10px] text-white/55">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-400 transition-colors duration-150 hover:text-blue-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/40 uppercase">
            © {new Date().getFullYear()} {brand.name} — Inference systems
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/40 uppercase">
            Built in {brand.location}
          </p>
        </div>
      </div>
    </footer>
  )
}
