import { brand } from '../../data/brand'
import { contact, contactCategories } from '../../data/contact'
import { ContactForm } from './ContactForm'
import { CONTACT_SURFACE } from './contactSurface'

/**
 * The main contact section — a balanced two-column layout.
 *
 * Left: the context a visitor needs before writing (what to tell us, and which
 * kind of conversation they are starting), plus whatever contact details are
 * actually verified. Right: the form. The section carries the `contact` anchor
 * that the hero and closing CTAs scroll to.
 */
export function ContactMainSection() {
  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-white/[0.06] text-white"
      style={{ backgroundColor: CONTACT_SURFACE.raised }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${CONTACT_SURFACE.accent}0F 1px, transparent 1px), linear-gradient(to bottom, ${CONTACT_SURFACE.accent}0F 1px, transparent 1px)`,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px]"
                style={{ backgroundColor: CONTACT_SURFACE.accent }}
              />
              <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
                01 — Start the right conversation
              </p>
            </div>

            <h2 className="mt-6 font-display text-[clamp(1.6rem,5vw,2.4rem)] leading-[1.08] tracking-[-0.02em] text-[#F7F8FF] text-balance">
              What are you working on?
            </h2>

            <p className="mt-5 max-w-[520px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              Give us a little context about your work, technical question, or
              potential collaboration. A focused message helps us understand where
              the conversation should begin.
            </p>

            <ul className="mt-10 border-t border-white/[0.08]">
              {contactCategories.map((category) => (
                <li key={category.id} className="border-b border-white/[0.06] py-5">
                  <h3 className="text-sm font-medium text-[#F7F8FF]">{category.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.65] text-[#A1A9BF] text-pretty">
                    {category.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
                Contact channel
              </p>

              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-3 inline-block text-sm text-[#9FB3FF] underline-offset-4 transition-colors hover:text-[#F7F8FF] hover:underline"
                >
                  {contact.email}
                </a>
              ) : (
                <p className="mt-3 max-w-[420px] text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
                  A direct email address is not published yet — the form is the
                  primary contact channel.
                </p>
              )}

              {contact.profiles.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {contact.profiles.map((profile) => (
                    <li key={profile.href}>
                      <a
                        href={profile.href}
                        className="text-sm text-[#9FB3FF] underline-offset-4 transition-colors hover:text-[#F7F8FF] hover:underline"
                      >
                        {profile.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-6 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-white/10" />
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#6C7A99] uppercase">
                  Based in {brand.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
