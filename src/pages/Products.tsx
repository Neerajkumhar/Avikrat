import { useState } from 'react'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Languages,
  Mic,
  Monitor,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { whisperTypeProduct, type ProductHighlight } from '../data/products'
import { Section } from '../components/layout/Section'
import { TechCtaBrand } from '../components/technology/TechCtaBrand'

const HIGHLIGHT_ICONS: Record<ProductHighlight['icon'], typeof Mic> = {
  mic: Mic,
  shield: ShieldCheck,
  languages: Languages,
  download: Download,
}

export default function Products() {
  const product = whisperTypeProduct
  const [copiedSha, setCopiedSha] = useState(false)
  const [shaPlatform, setShaPlatform] = useState<'windows' | 'linux'>('windows')
  const activeSha = shaPlatform === 'windows' ? product.pakSha256 : product.linuxPakSha256

  useSeo({
    title: `Products — ${product.name}`,
    description: `${product.name}: ${product.tagline} Created by ${product.creator}, powered by ${brand.name}. Download Windows or Linux installers with 6 offline Whisper & Hinglish models.`,
    path: '/products',
  })

  function handleCopySha() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(activeSha).then(() => {
        setCopiedSha(true)
        setTimeout(() => setCopiedSha(false), 1800)
      })
    }
  }

  return (
    <div className="flex w-full flex-col bg-surface text-text-primary">
      {/* Hero */}
      <section
        id="whispertype"
        className="relative isolate overflow-hidden border-b border-border bg-surface"
      >
        <div
          className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(0,113,227,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,113,227,0.05)_1px,transparent_1px)] [background-size:72px_72px]"
          aria-hidden="true"
        />
        <div
          className="absolute -right-44 top-0 h-[540px] w-[540px] rounded-full bg-blue-500/10 blur-[150px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-16 lg:px-12 lg:pt-28 lg:pb-20">
          <div className="flex items-center gap-3">
            <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
            <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
              {brand.name} / Products
            </p>
          </div>

          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-5">
                <img
                  src={product.logoSrc}
                  alt={`${product.name} logo`}
                  width={76}
                  height={76}
                  className="h-16 w-16 shrink-0 rounded-2xl shadow-[0_10px_28px_rgba(94,92,230,0.22)] sm:h-[76px] sm:w-[76px]"
                />
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-raised px-3.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary uppercase">
                      v{product.version} · {product.platform}
                    </span>
                  </div>
                </div>
              </div>

              <h1 className="mt-6 font-display font-normal leading-[1.04] tracking-[-0.02em] text-[clamp(2rem,6.4vw,3.5rem)] text-text-primary lg:text-[clamp(48px,5vw,68px)]">
                {product.name}
                <span className="mt-2 block text-accent">{product.tagline}</span>
              </h1>

              <p className="mt-6 max-w-[600px] text-sm leading-[1.7] text-text-secondary text-pretty sm:text-[15px]">
                {product.description}
              </p>

              <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
                Created by {product.creator} · Powered by {product.poweredBy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={product.installerUrl}
                  download={product.installerFileName}
                  className="btn-solid inline-flex min-h-12 items-center justify-center gap-2.5 px-6 text-sm font-medium shadow-[0_6px_22px_rgba(0,0,0,0.16)] active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download for Windows ({product.installerSize})</span>
                </a>

                <a
                  href={product.linuxInstallerUrl}
                  download={product.linuxInstallerFileName}
                  className="btn-accent inline-flex min-h-12 items-center justify-center gap-2.5 px-6 text-sm font-medium shadow-[0_6px_22px_rgba(0,113,227,0.22)] active:scale-[0.98]"
                >
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>Download for Linux ({product.linuxInstallerSize})</span>
                </a>

                <a
                  href={product.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass inline-flex min-h-12 items-center justify-center gap-2 px-5 text-sm font-medium active:scale-[0.98]"
                >
                  <span>View on HuggingFace</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-3 text-xs text-text-muted">
                Windows: <span className="font-mono text-text-secondary">{product.installerFileName}</span> ({product.installerSize}) · Linux:{' '}
                <span className="font-mono text-text-secondary">chmod +x {product.linuxInstallerFileName} &amp;&amp; ./{product.linuxInstallerFileName}</span>
              </p>
            </div>

            {/* Product Spec Glass Card */}
            <div className="glass-panel p-7 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={product.logoSrc}
                    alt={`${product.name} icon`}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-xl shadow-sm"
                  />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                      Release Specification
                    </p>
                    <h2 className="mt-1 font-display text-xl font-medium text-text-primary">
                      {product.name} Desktop Kit
                    </h2>
                  </div>
                </div>
                <span className="rounded-full border border-border bg-surface-raised px-3 py-1 font-mono text-[10px] text-text-primary uppercase">
                  Ready
                </span>
              </div>

              <dl className="mt-5 divide-y divide-border text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="flex items-center gap-2 text-text-secondary">
                    <Monitor className="h-4 w-4 text-accent" aria-hidden="true" />
                    Platform
                  </dt>
                  <dd className="font-medium text-text-primary">{product.platform}</dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="flex items-center gap-2 text-text-secondary">
                    <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                    Windows Installer
                  </dt>
                  <dd className="font-mono text-xs font-medium text-text-primary">
                    {product.installerFileName} ({product.installerSize})
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="flex items-center gap-2 text-text-secondary">
                    <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
                    Linux Installer
                  </dt>
                  <dd className="font-mono text-xs font-medium text-text-primary">
                    {product.linuxInstallerFileName} ({product.linuxInstallerSize})
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="flex items-center gap-2 text-text-secondary">
                    <HardDrive className="h-4 w-4 text-accent" aria-hidden="true" />
                    Offline AI Pack
                  </dt>
                  <dd className="font-medium text-text-primary">
                    {product.fullPackSize} Win / {product.linuxFullPackSize} Linux (6 Models)
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="flex items-center gap-2 text-text-secondary">
                    <Mic className="h-4 w-4 text-accent" aria-hidden="true" />
                    Execution
                  </dt>
                  <dd className="font-medium text-text-primary">
                    CUDA (float16) / CPU (int8)
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-text-secondary">Publisher</dt>
                  <dd className="font-medium text-text-primary">
                    {product.creator} · {product.poweredBy}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-xl border border-border bg-surface-raised p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
                      Pack SHA-256
                    </span>
                    <button
                      type="button"
                      onClick={() => setShaPlatform('windows')}
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                        shaPlatform === 'windows'
                          ? 'bg-accent text-white'
                          : 'border border-border bg-white text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Win
                    </button>
                    <button
                      type="button"
                      onClick={() => setShaPlatform('linux')}
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                        shaPlatform === 'linux'
                          ? 'bg-accent text-white'
                          : 'border border-border bg-white text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Linux
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySha}
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-white px-2 py-0.5 font-mono text-[10px] text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {copiedSha ? (
                      <>
                        <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 break-all font-mono text-[11px] leading-relaxed text-text-secondary">
                  {activeSha}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <Section tone="raised" id="highlights">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            01 — Capabilities
          </p>
        </div>
        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.5rem,4.5vw,2.6rem)]">
          Built for instant offline dictation.
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {product.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.icon]
            return (
              <div key={item.title} className="glass-panel p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-medium text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-text-secondary">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Included Models */}
      <Section tone="default" id="bundled-models">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            02 — Balanced Model Pack
          </p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.5rem,4.5vw,2.6rem)]">
              6 local AI models included inside setup.
            </h2>
            <p className="mt-3 max-w-[600px] text-sm leading-6 text-text-secondary sm:text-[15px]">
              Switch between speed, high-accuracy multilingual transcription, or Roman-script Hinglish anytime without extra downloads.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={product.installerUrl}
              download={product.installerFileName}
              className="btn-solid inline-flex min-h-11 items-center gap-2 px-5 text-sm font-medium"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Windows Kit</span>
            </a>
            <a
              href={product.linuxInstallerUrl}
              download={product.linuxInstallerFileName}
              className="btn-accent inline-flex min-h-11 items-center gap-2 px-5 text-sm font-medium"
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>Linux Kit</span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {product.bundledModels.map((model) => (
            <div key={model.id} className="glass-panel flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-surface-raised px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                    {model.category}
                  </span>
                  <span className="font-mono text-xs text-text-muted">{model.size}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-medium text-text-primary">
                  {model.name}
                  {model.isDefault && (
                    <span className="ml-2 rounded border border-border bg-surface-raised px-2 py-0.5 align-middle font-mono text-[9px] tracking-[0.12em] text-text-secondary uppercase">
                      Default
                    </span>
                  )}
                </h3>
                <p className="mt-1 break-all font-mono text-[11px] text-text-muted">
                  {model.id}
                </p>
                <p className="mt-3 text-sm leading-6 text-text-secondary">{model.note}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Install Steps */}
      <Section tone="glass" id="how-to-install">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_12px_rgba(0,113,227,0.5)]" />
          <p className="font-mono text-[9px] tracking-[0.25em] text-accent uppercase sm:text-[10px]">
            03 — Installation
          </p>
        </div>
        <h2 className="font-display text-balance font-normal leading-[1.08] tracking-[-0.02em] text-text-primary text-[clamp(1.5rem,4.5vw,2.6rem)]">
          Ready in three steps.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {product.installSteps.map((step) => (
            <div key={step.step} className="rounded-2xl border border-border bg-white p-6">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Step {step.step}
              </p>
              <h3 className="mt-3 font-display text-lg font-medium text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <TechCtaBrand
        eyebrowTitle="Get started"
        title="Dictate locally on Windows & Linux."
        lede={`Download ${product.name} v${product.version} for Windows (${product.installerSize}) or Linux (${product.linuxInstallerSize}) — crafted by ${product.creator} and powered by ${brand.name}.`}
        primary={{ to: '/contact', label: 'Contact Engineering' }}
        secondary={{ to: '/models', label: 'Explore Models' }}
        titleClassName="text-[clamp(1.25rem,5.4vw,1.5rem)] sm:text-4xl lg:text-[clamp(42px,4vw,52px)]"
      />
    </div>
  )
}
