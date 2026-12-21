import { useSeo } from '../hooks/useSeo'
import { Section } from '../components/layout/Section'

export default function Terms() {
  useSeo({
    title: 'Terms',
    description:
      'AVIKRAT terms of use — research-stage site, no warranties, contact for enquiries.',
    path: '/terms',
  })

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
      <Section tone="sunken" id="terms" className="pt-20 pb-32">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
            <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
              Terms
            </p>
          </div>

          <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.75rem,6vw,2.125rem)] sm:text-[clamp(2.125rem,4vw,2.375rem)] lg:text-[clamp(2.25rem,3.3vw,2.625rem)]">
            Terms of use
          </h2>

          <p className="mt-5 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            This site is operated by AVIKRAT, a research-stage deep-tech
            company exploring persistent-state inference architecture. The
            content on this site is provided for informational purposes only.
          </p>

          <p className="mt-6 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            No product, model, benchmark result, or deployment capability
            described on this site is offered as a commercial service. All
            performance claims are hypotheses under validation and no metrics
            have been measured or published.
          </p>

          <p className="mt-6 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            By using the contact form, you agree that your message may be
            stored and used to respond to your enquiry. AVIKRAT does not sell
            or share your personal information.
          </p>

          <p className="mt-6 max-w-[560px] text-sm leading-[1.65] text-text-secondary sm:text-[15px]">
            AVIKRAT makes no warranties, express or implied, about the
            accuracy or completeness of the information on this site. All
            liability for reliance on the content is disclaimed to the fullest
            extent permitted by law.
          </p>

          <p className="mt-6 text-[11px] font-mono tracking-[0.18em] text-text-muted uppercase">
            Questions about these terms? Contact us at contact@avikrat.com.
          </p>
        </div>
      </Section>
    </div>
  )
}
