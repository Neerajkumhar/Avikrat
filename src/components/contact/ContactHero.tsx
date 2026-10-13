import { Button } from '../buttons/Button'
import { CONTACT_SURFACE, FLOW_PULSE, scrollToId } from './contactSurface'

/**
 * Hero — "AVIKRAT / CONTACT".
 *
 * The headline names the conversation AVIKRAT wants to have. The illustration
 * on the right is the page's whole mental model: a persistent-state node at the
 * centre, with fine connections reaching out to research, infrastructure, and
 * model nodes — a system, not a network graphic. The primary action scrolls to
 * the form; the secondary goes to the research page.
 */
export function ContactHero() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden border-b border-white/[0.06] text-white"
      style={{ backgroundColor: CONTACT_SURFACE.base }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-size:72px_72px]"
        style={{
          backgroundImage: `linear-gradient(to right, ${CONTACT_SURFACE.accent}12 1px, transparent 1px), linear-gradient(to bottom, ${CONTACT_SURFACE.accent}12 1px, transparent 1px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(57,143,255,0.14),rgba(134,87,255,0.07)_55%,transparent_72%)] sm:-right-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[5px] w-[5px]"
            style={{
              backgroundColor: CONTACT_SURFACE.accent,
              boxShadow: `0 0 12px ${CONTACT_SURFACE.accent}80`,
            }}
          />
          <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase sm:text-[10px]">
            AVIKRAT / CONTACT
          </p>
        </div>

        <h1 className="mt-8 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(1.9rem,8.4vw,2.7rem)] text-[#F7F8FF] text-balance sm:text-[clamp(2.4rem,6.4vw,3.6rem)] lg:text-[clamp(46px,4.4vw,64px)]">
          Let's talk about the systems{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            behind inference.
          </span>
        </h1>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-[#C4CBE0] text-pretty sm:text-base">
              Whether you're exploring persistent-state architectures,
              evaluating inference efficiency, or interested in research
              collaboration, start with the question you're trying to solve.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button variant="brand" size="lg" onClick={() => scrollToId('contact')}>
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Start a Conversation
                </span>
              </Button>
              <Button to="/research" variant="outline" size="lg">
                <span className="font-display text-xs tracking-[0.22em] uppercase">
                  Explore the Research
                </span>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px]"
                style={{ backgroundColor: CONTACT_SURFACE.accent }}
              />
              <p className="font-mono text-[8px] tracking-[0.22em] text-[#6C7A99] uppercase sm:text-[9px]">
                Research-stage systems · not production services
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContactNetworkDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Persistent-state node at the centre; research, infrastructure, and model
 * nodes reached by fine, pulsing connections. Abstract and structural — the
 * pulse encodes "information flows along this link", nothing more.
 */
function ContactNetworkDiagram() {
  return (
    <svg
      viewBox="0 0 460 420"
      role="img"
      aria-label="Diagram: a persistent-state node at the centre of an inference system, connected by ongoing links to research, infrastructure, and model nodes."
      className="mx-auto h-auto w-full max-w-[440px]"
    >
      <defs>
        <linearGradient id="ct-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#398BFF" />
          <stop offset="100%" stopColor="#8657FF" />
        </linearGradient>
        <radialGradient id="ct-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#398BFF" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* faint orbit — structure, not decoration */}
      <circle
        cx="230"
        cy="210"
        r="140"
        fill="none"
        stroke="#242A40"
        strokeWidth="1"
        strokeDasharray="2 6"
      />

      {/* connections */}
      <line
        x1="230"
        y1="162"
        x2="230"
        y2="78"
        stroke="#398BFF99"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M225 82 L230 74 L235 82 Z" fill="#398BFF99" />

      <line
        x1="204"
        y1="246"
        x2="104"
        y2="338"
        stroke="#398BFF80"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M101 331 L98 341 L108 338 Z" fill="#398BFF80" />

      <line
        x1="256"
        y1="246"
        x2="356"
        y2="338"
        stroke="#8657FF80"
        strokeWidth="1.5"
        className={FLOW_PULSE}
      />
      <path d="M352 338 L362 341 L359 331 Z" fill="#8657FF80" />

      {/* persistent-state core */}
      <circle cx="230" cy="210" r="66" fill="url(#ct-glow)" />
      <polygon
        points="278,210 254,168.4 206,168.4 182,210 206,251.6 254,251.6"
        fill="#0D1020"
        stroke="url(#ct-core)"
        strokeWidth="1.5"
      />
      <text x="230" y="206" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#CFD6FF">
        PERSISTENT
      </text>
      <text x="230" y="219" textAnchor="middle" fontSize="9" letterSpacing="1" fill="#CFD6FF">
        STATE
      </text>

      {/* satellite nodes */}
      <rect x="170" y="44" width="120" height="34" rx="3" fill="#398BFF12" stroke="#398BFF66" />
      <text x="230" y="65" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#9FB3FF">
        RESEARCH
      </text>

      <rect x="26" y="336" width="130" height="34" rx="3" fill="#0D1020" stroke="#242A40" />
      <text x="91" y="357" textAnchor="middle" fontSize="8.5" letterSpacing="1.2" fill="#A1A9BF">
        INFRASTRUCTURE
      </text>

      <rect x="304" y="336" width="130" height="34" rx="3" fill="#0D1020" stroke="#242A40" />
      <text x="369" y="357" textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="#A1A9BF">
        MODEL
      </text>

      <text x="230" y="404" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#5D6784">
        STATE CARRIED · QUESTIONS IN
      </text>
    </svg>
  )
}
