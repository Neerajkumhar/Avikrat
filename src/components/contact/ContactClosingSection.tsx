import { useRef } from 'react'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../buttons/Button'
import { CONTACT_SURFACE, scrollToId } from './contactSurface'

/**
 * Closing call-to-action.
 *
 * Visually twins the Technology-family close (one violet radial illuminant,
 * centred Isometra headline, mono eyebrow), but its single action scrolls back
 * to the form rather than routing — the reader is already on /contact.
 */
export function ContactClosingSection() {
  const revealRef = useRef<HTMLDivElement>(null)
  const reveal = useReveal(revealRef)

  return (
    <section
      data-theme="dark"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] text-white"
      style={{ backgroundColor: CONTACT_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${CONTACT_SURFACE.accent}0D 1px, transparent 1px), linear-gradient(to bottom, ${CONTACT_SURFACE.accent}0D 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(134,87,255,0.16),rgba(134,87,255,0.05)_52%,transparent_68%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div ref={revealRef} className={`mx-auto max-w-3xl text-center ${reveal}`}>
          <div className="mb-7 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-10"
              style={{ backgroundColor: `${CONTACT_SURFACE.accent}80` }}
            />
            <p className="font-mono text-[10px] tracking-[0.28em] text-[#9BB1FF] uppercase">
              04 — Next steps
            </p>
            <span
              aria-hidden="true"
              className="h-px w-10"
              style={{ backgroundColor: `${CONTACT_SURFACE.accent}80` }}
            />
          </div>

          <h2 className="font-display text-3xl leading-[1.06] font-normal tracking-[-0.02em] text-balance sm:text-4xl lg:text-[clamp(40px,3.6vw,52px)]">
            Good systems begin with better questions.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-[1.7] text-[#A1A9BF] text-pretty sm:text-[15px]">
            If you have read this far and still have a question, that is usually the
            one worth asking. A precise problem makes a better conversation.
          </p>

          <div className="mt-11 flex items-center justify-center">
            <Button variant="brand" size="lg" onClick={() => scrollToId('contact')}>
              <span className="font-display text-xs tracking-[0.22em] uppercase">Get in Touch</span>
            </Button>
          </div>

          <div aria-hidden="true" className="mx-auto mt-16 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-white/10" />
            <span
              className="h-[5px] w-[5px] rotate-45"
              style={{
                backgroundColor: CONTACT_SURFACE.accent,
                boxShadow: `0 0 10px ${CONTACT_SURFACE.accent}B3`,
              }}
            />
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
