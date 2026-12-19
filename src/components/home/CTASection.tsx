import { Link } from 'react-router-dom'
import { Section } from '../layout/Section'

export function CTASection() {
  return (
    <Section className="pt-24 pb-32">
      <div className="glass-panel p-10 md:p-16 text-center">
        <h2 className="font-display font-normal text-3xl md:text-5xl leading-tight text-text-primary mb-6">
          Ready to rethink inference?
        </h2>
        <p className="max-w-2xl mx-auto text-lg text-text-secondary mb-10 leading-relaxed">
          Start a conversation about persistent-state inference, long-context
          workloads, or infrastructure requirements.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-8 py-4 text-accent-contrast font-medium shadow-lg shadow-black/10 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all active:scale-[0.98]"
        >
          Contact AVIKRAT →
        </Link>
      </div>
    </Section>
  )
}
