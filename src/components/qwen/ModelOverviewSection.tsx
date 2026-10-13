import { TechSectionShell } from '../technology/TechSectionShell'
import { QWEN_SURFACE } from './qwenSurface'

/**
 * Section 01 — the two components, kept visually distinct.
 *
 * Base model and AVIKRAT architecture are separate panels joined by a single
 * hairline with a node between them: one system, two layers. The clarification
 * below exists because the demo's whole premise is that these are not the same
 * thing — AVIKRAT is not a language model and does not touch the weights.
 */
export function ModelOverviewSection() {
  return (
    <TechSectionShell
      id="components"
      index="01"
      label="Two components"
      title="The model stays. The inference path changes."
      titleClassName="text-[clamp(1.3rem,5.4vw,3.5rem)]! sm:text-[clamp(2rem,5vw,3.5rem)]! lg:text-[clamp(40px,3.8vw,54px)]!"
      lede="Reading this demonstration means keeping two things apart: the language model that generates text, and the inference architecture that decides how context is carried into it."
      surface={{ base: QWEN_SURFACE.base, raised: QWEN_SURFACE.secondary, accent: QWEN_SURFACE.accent }}
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-white/[0.08] lg:block"
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 hidden h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#398BFF] bg-[#0D1020] lg:block"
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
          {/* Base model — the constant */}
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#6C7A99] uppercase">
              01 — Base model
            </p>
            <h3 className="mt-4 font-display text-xl leading-tight font-normal tracking-[-0.02em] text-[#F7F8FF] sm:text-[26px]">
              Base model
            </h3>
            <p className="mt-4 max-w-[420px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              Qwen3-1.7B is the existing language model used for the
              demonstration. Its learned parameters are fixed and used as-is.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 border border-[#242A40] bg-white/[0.02] px-2.5 py-1">
              <span aria-hidden="true" className="h-[5px] w-[5px] rounded-[1px] bg-[#5D6784]" />
              <span className="font-mono text-[9px] tracking-[0.14em] text-[#8E9AB2] uppercase">
                Unchanged · trained externally
              </span>
            </p>
          </div>

          {/* AVIKRAT architecture — the explored layer */}
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#9FB3FF] uppercase">
              02 — AVIKRAT architecture
            </p>
            <h3 className="mt-4 bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text font-display text-xl leading-tight font-normal tracking-[-0.02em] text-transparent sm:text-[26px]">
              AVIKRAT architecture
            </h3>
            <p className="mt-4 max-w-[440px] text-sm leading-[1.75] text-[#A1A9BF] text-pretty sm:text-[15px]">
              A research approach exploring how historical information can be
              processed into a compact persistent representation and combined
              with recent local context during decoding.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 border border-[#398BFF]/40 bg-[#398BFF]/[0.06] px-2.5 py-1">
              <span
                aria-hidden="true"
                className="h-[5px] w-[5px] rounded-[1px] bg-[#398BFF] shadow-[0_0_8px_rgba(57,143,255,0.7)]"
              />
              <span className="font-mono text-[9px] tracking-[0.14em] text-[#9FB3FF] uppercase">
                Explored · inference layer
              </span>
            </p>
          </div>
        </div>
      </div>

      <p className="mt-12 max-w-[680px] border-t border-white/[0.06] pt-8 text-[13px] leading-[1.75] text-[#8E9AB2] text-pretty">
        AVIKRAT is not the base language model. It does not replace Qwen3-1.7B's
        learned parameters — it is an inference architecture applied on top of
        them, and this demonstration is a research exercise, not a released
        product.
      </p>
    </TechSectionShell>
  )
}
