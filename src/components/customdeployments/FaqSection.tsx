import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE } from './deploySurface'
import { faqs } from '../../data/customDeployments'

/**
 * FAQ — "Questions before deployment".
 *
 * Built on native `<details>`, so expansion works for keyboard, touch and
 * screen readers without a line of JavaScript, and hover is never the only way
 * to reach an answer. Every answer is written to deflate, not inflate, the
 * expectation: no promised turnaround, availability, or gain.
 */
export function FaqSection() {
  return (
    <TechSectionShell
      id="faq"
      index="08"
      label="FAQ"
      title="Questions before deployment."
      lede="The things worth settling before a conversation starts. If an answer here is a no, it is written as one."
      tone="raised"
      surface={DEPLOY_SURFACE}
    >
      <div className="border-t border-white/[0.1]">
        <ul>
          {faqs.map((item) => (
            <li key={item.id}>
              <details className="group border-b border-white/[0.1]">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 transition-colors duration-150 hover:bg-white/[0.02] [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1 font-display text-base leading-[1.2] tracking-[-0.01em] text-[#1D1D1F] transition-colors duration-150 group-hover:text-blue-200 sm:text-lg">
                    {item.question}
                  </span>

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-2 w-4 shrink-0 text-white/40 transition-transform duration-200 group-hover:text-blue-400 group-open:rotate-90"
                  >
                    <path d="M0 4 H12" />
                    <path d="M9 1 L14 4 L9 7" />
                  </svg>
                </summary>

                <div className="pb-6 sm:pl-8">
                  <div className="border-l border-[#0071E34D] pl-4">
                    <p className="max-w-2xl text-sm leading-[1.75] text-[#555555] text-pretty">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </TechSectionShell>
  )
}
