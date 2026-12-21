import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { footerGroups } from '../../data/navigation'
import { contact } from '../../data/contact'
import { Logo } from '../../assets/logo/Logo'
import { ExternalLink } from 'lucide-react'

/** Footer - light, consistent on every page. */
export function Footer() {
  return (
    <footer className="border-t border-border bg-[#F5F5F7] text-text-primary">
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-x-10 gap-y-12 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-6 text-text-secondary text-pretty">
              {brand.positioning}
            </p>
            <p className="mt-6 font-deva text-sm text-text-muted">{brand.tagline}</p>

            {contact.email && (
              <div className="mt-8">
                <p className="font-display uppercase tracking-[0.24em] text-[10px] text-text-muted mb-3">
                  Contact
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm text-text-secondary transition-colors duration-150 hover:text-accent"
                >
                  {contact.email}
                </a>
              </div>
            )}

            {contact.profiles.length > 0 && (
              <div className="mt-6 flex gap-3">
                {contact.profiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-text-secondary transition-colors hover:border-accent hover:text-accent"
                    aria-label={profile.label}
                  >
                    <ExternalLink className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="lg:col-span-2"
            >
              <h2 className="font-display uppercase tracking-[0.24em] text-[10px] text-text-muted">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-text-secondary transition-colors duration-150 hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
            © {new Date().getFullYear()} {brand.name} — Inference systems
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
            Built in {brand.location}
          </p>
        </div>
      </div>
    </footer>
  )
}
