import { useSeo } from '../hooks/useSeo'
import { Section } from '../components/layout/Section'

export default function Privacy() {
  useSeo({
    title: 'Privacy',
    description:
      'AVIKRAT privacy statement — how we handle information you share through the contact form.',
    path: '/privacy',
  })

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
      <Section tone="sunken" id="privacy" className="pt-20 pb-32">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
            <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
              Privacy
            </p>
          </div>

          <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
            Privacy statement
          </h2>

          <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            AVIKRAT is a research-stage company. We do not sell or share your
            personal information. The only data we collect is what you submit
            through the contact form on this site, used solely to respond to
            your enquiry.
          </p>

          <p className="mt-6 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            If you email us directly at contact@avikrat.com, your message and
            address are used only for correspondence and are not added to any
            mailing list or shared with third parties.
          </p>

          <p className="mt-6 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            We do not use cookies, analytics, or tracking scripts on this site
            beyond what is necessary for the contact form to function.
          </p>

          <p className="mt-6 text-[11px] font-mono tracking-[0.18em] text-text-muted uppercase">
            Questions about this statement? Contact us at contact@avikrat.com.
          </p>
        </div>
      </Section>
    </div>
  )
}
