import { brand } from '../../data/brand'
import { contactCategories } from '../../data/contact'
import { ContactForm } from './ContactForm'
import { Section } from '../layout/Section'

export function ContactMainSection() {
  return (
    <Section tone="sunken" id="contact" className="pt-20 pb-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
              <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
                01 — Start the right conversation
              </p>
            </div>

            <h2 className="mt-6 font-display text-[clamp(1.6rem,5vw,2.4rem)] leading-[1.08] tracking-[-0.02em] text-text-primary text-balance">
              What are you working on?
            </h2>

            <p className="mt-5 max-w-[520px] text-sm leading-[1.75] text-text-secondary text-pretty sm:text-[15px]">
              Give us a little context about your work, technical question, or
              potential collaboration. A focused message helps us understand where
              the conversation should begin.
            </p>

            <ul className="mt-10 border-t border-border">
              {contactCategories.map((category) => (
                <li key={category.id} className="border-b border-border py-5">
                  <h3 className="text-sm font-medium text-text-primary">{category.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.65] text-text-secondary text-pretty">
                    {category.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="font-mono text-[9px] tracking-[0.25em] text-text-muted uppercase">
                Contact channel
              </p>

              <p className="mt-3 max-w-[420px] text-sm leading-[1.7] text-text-secondary text-pretty">
                Reach us directly at <a href="mailto:contact@avikrat.com" className="text-accent underline underline-offset-4 hover:text-accent-hover">contact@avikrat.com</a>, or use the form below.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-6 bg-border" />
                <p className="font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase">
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
    </Section>
  )
}
