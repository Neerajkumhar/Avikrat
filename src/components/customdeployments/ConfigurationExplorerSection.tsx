import { Button } from '../buttons/Button'
import { TechSectionShell } from '../technology/TechSectionShell'
import { DEPLOY_SURFACE, scrollToId } from './deploySurface'
import {
  deploymentEnvironments,
  developmentStages,
  evaluationPriorities,
  type DeployOption,
  type DeploymentConfig,
  workloadTypes,
} from '../../data/customDeployments'

interface Group {
  id: string
  key: keyof DeploymentConfig
  title: string
  options: DeployOption[]
}

const GROUPS: Group[] = [
  { id: 'workload', key: 'workloadType', title: 'Workload type', options: workloadTypes },
  {
    id: 'environment',
    key: 'environment',
    title: 'Deployment environment',
    options: deploymentEnvironments,
  },
  {
    id: 'priority',
    key: 'priority',
    title: 'Primary evaluation priority',
    options: evaluationPriorities,
  },
  { id: 'stage', key: 'stage', title: 'Development stage', options: developmentStages },
]

interface Props {
  config: DeploymentConfig
  onChange: (key: keyof DeploymentConfig, value: string) => void
}

/**
 * Section 04 — the configuration explorer.
 *
 * Four mutually-exclusive groups built on native radios (visually hidden behind
 * styled labels), so selection works for keyboard and screen readers with no
 * custom widget. Choices are lifted to the page and reused as the prefill for
 * the enquiry form, so what a visitor configures here is what they submit.
 *
 * The summary reports the visitor's own selections — it does not invent a
 * recommendation or imply the configuration is supported.
 */
export function ConfigurationExplorerSection({ config, onChange }: Props) {
  return (
    <TechSectionShell
      id="configuration"
      index="04"
      label="Configuration"
      title={
        <>
          Define the constraints{' '}
          <span className="bg-gradient-to-r from-[#398BFF] to-[#8657FF] bg-clip-text text-transparent">
            that matter.
          </span>
        </>
      }
      lede="Set the shape of the workload, the environment it runs in, and the evidence you need. These selections carry straight into the enquiry below."
      tone="raised"
      surface={DEPLOY_SURFACE}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
        <div className="space-y-9">
          {GROUPS.map((group) => (
            <fieldset key={group.id}>
              <legend className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
                {group.title}
              </legend>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {group.options.map((option) => {
                  const id = `${group.id}-${option.id}`
                  const checked = config[group.key] === option.id
                  return (
                    <label
                      key={option.id}
                      htmlFor={id}
                      className={`flex cursor-pointer items-center gap-3 rounded-sm border px-3.5 py-3 text-sm transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#398BFF]/40 ${
                        checked
                          ? 'border-[#398BFF] bg-[#398BFF14] text-[#F7F8FF]'
                          : 'border-[#242A40] bg-[#0B0E1C] text-[#A1A9BF] hover:border-[#3A4159] hover:text-[#C4CBE0]'
                      }`}
                    >
                      <input
                        id={id}
                        name={group.key}
                        type="radio"
                        value={option.id}
                        checked={checked}
                        onChange={() => onChange(group.key, option.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-150 ${
                          checked ? 'bg-[#398BFF]' : 'bg-[#3A4159]'
                        }`}
                      />
                      <span className="min-w-0">{option.label}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <ConfigurationSummary config={config} />
      </div>
    </TechSectionShell>
  )
}

function ConfigurationSummary({ config }: { config: DeploymentConfig }) {
  const selected = GROUPS.map((group) => ({
    title: group.title,
    value: group.options.find((option) => option.id === config[group.key])?.label ?? null,
  }))
  const anySelected = selected.some((row) => row.value !== null)

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-sm border border-white/[0.1] bg-[#0D1020] p-6">
        <p className="font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          Selected requirements
        </p>

        <dl className="mt-5 space-y-4">
          {selected.map((row) => (
            <div key={row.title}>
              <dt className="font-mono text-[9px] tracking-[0.18em] text-[#5D6784] uppercase">
                {row.title}
              </dt>
              <dd
                className={`mt-1 text-sm ${
                  row.value ? 'text-[#F7F8FF]' : 'text-[#6C7A99]'
                }`}
              >
                {row.value ?? 'Not selected'}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 border-t border-white/[0.08] pt-6">
          <Button
            variant="brand"
            size="lg"
            className="w-full"
            onClick={() => scrollToId('enquiry')}
          >
            <span className="font-display text-xs tracking-[0.22em] uppercase">
              Discuss This Configuration
            </span>
          </Button>
          <p className="mt-3 text-[11px] leading-[1.6] text-[#6C7A99]">
            {anySelected
              ? 'Your selections will pre-fill the enquiry form below.'
              : 'Choose any combination — you can revise it in the form.'}
          </p>
        </div>
      </div>
    </aside>
  )
}
