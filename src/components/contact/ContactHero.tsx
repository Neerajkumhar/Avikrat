import { Button } from '../buttons/Button'
import { Section } from '../layout/Section'

export function ContactHero() {
  return (
    <Section id="contact-hero" className="pt-20 pb-16">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            AVIKRAT / CONTACT
          </p>
        </div>

        <h1 className="mt-8 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.9rem,8.4vw,2.7rem)] text-text-primary text-balance sm:text-[clamp(2.4rem,6.4vw,3.6rem)] lg:text-[clamp(46px,4.4vw,64px)]">
          Let's talk about the systems{' '}
          <span className="text-accent">behind inference.</span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-text-secondary text-pretty sm:text-base">
              Whether you're exploring persistent-state architectures,
              evaluating inference efficiency, or interested in research
              collaboration, start with the question you're trying to solve.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/technology" variant="primary" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Architecture
                </span>
              </Button>
              <Button to="/research" variant="glass" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Research
                </span>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span className="h-[5px] w-[5px] rounded-full bg-accent" />
              <p className="font-mono text-[8px] tracking-[0.22em] text-text-muted uppercase sm:text-[9px]">
                Research-stage systems · not production services
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel p-8 md:p-10">
            <ContactNetworkDiagram />
          </div>
        </div>
      </div>
    </Section>
  )
}

function ContactNetworkDiagram() {
  return (
    <svg
      viewBox="0 0 460 420"
      role="img"
      aria-label="Diagram: a persistent-state node at the centre of an inference system, connected by ongoing links to research, infrastructure, and model nodes."
      className="mx-auto h-auto w-full max-w-[440px]"
    >
      <defs>
        <radialGradient id="ct-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0071e3" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0071e3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="230" cy="210" r="140" fill="none" stroke="#e5e5e5" strokeWidth="1" strokeDasharray="2 6" />

      <line x1="230" y1="162" x2="230" y2="78" stroke="rgba(0,113,227,0.4)" strokeWidth="1.5" />
      <path d="M225 82 L230 74 L235 82 Z" fill="rgba(0,113,227,0.4)" />

      <line x1="204" y1="246" x2="104" y2="338" stroke="rgba(0,113,227,0.3)" strokeWidth="1.5" />
      <path d="M101 331 L98 341 L108 338 Z" fill="rgba(0,113,227,0.3)" />

      <line x1="256" y1="246" x2="356" y2="338" stroke="rgba(134,87,255,0.3)" strokeWidth="1.5" />
      <path d="M352 338 L362 341 L359 331 Z" fill="rgba(134,87,255,0.3)" />

      <circle cx="230" cy="210" r="66" fill="url(#ct-glow)" />
      <polygon points="278,210 254,168.4 206,168.4 182,210 206,251.6 254,251.6" fill="none" stroke="#0071e3" strokeWidth="1.5" />
      <text x="230" y="206" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#0071e3">PERSISTENT</text>
      <text x="230" y="219" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#0071e3">STATE</text>

      <rect x="170" y="44" width="120" height="34" rx="3" fill="none" stroke="rgba(0,113,227,0.4)" />
      <text x="230" y="65" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#0071e3">RESEARCH</text>

      <rect x="26" y="336" width="130" height="34" rx="3" fill="none" stroke="#c7c7cc" />
      <text x="91" y="357" textAnchor="middle" fontSize="8.5" letterSpacing="1.2" fill="#86868b">INFRASTRUCTURE</text>

      <rect x="304" y="336" width="130" height="34" rx="3" fill="none" stroke="#c7c7cc" />
      <text x="369" y="357" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#86868b">MODEL</text>

      <text x="230" y="404" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#86868b">STATE CARRIED · QUESTIONS IN</text>
    </svg>
  )
}
