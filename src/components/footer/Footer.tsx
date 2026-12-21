import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { footerGroups } from '../../data/navigation'
import { contact } from '../../data/contact'
import { Logo } from '../../assets/logo/Logo'
import { ExternalLink } from 'lucide-react'

/** Footer - light, consistent on every page. */
export function Footer() {
  return (
    <footer className="border-t border-border bg-white text-text-primary">
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-x-10 gap-y-12 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Logo imgClassName="h-7" />
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-text-secondary text-pretty">
              {brand.positioning}
            </p>
            <p className="mt-6 font-deva text-sm text-text-muted">{brand.tagline}</p>

            {contact.email && (
              <div className="mt-8">
                <p className="font-mono uppercase tracking-[0.18em] text-[11px] text-text-muted mb-3">
                  Contact
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[15px] text-text-secondary transition-colors duration-150 hover:text-accent"
                >
                  {contact.email}
                </a>
              </div>
            )}

            {contact.profiles.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {contact.profiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
                  >
                    {profile.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
              <h2 className="font-mono uppercase tracking-[0.18em] text-[11px] text-text-muted">
                {group.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[15px] text-text-secondary transition-colors duration-150 hover:text-accent"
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
