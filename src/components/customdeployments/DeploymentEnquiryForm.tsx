import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowUpRight, CheckCircle2, ChevronDown, TriangleAlert } from 'lucide-react'
import { submitInquiry } from '../../services/submitInquiry'
import {
  deploymentEnvironments,
  developmentStages,
  evaluationPriorities,
  optionLabel,
  type DeployOption,
  type DeploymentConfig,
  workloadTypes,
} from '../../data/customDeployments'

interface FormValues {
  name: string
  email: string
  organization: string
  role: string
  workloadType: string
  baseModel: string
  environment: string
  hardware: string
  contextLength: string
  objective: string
  stage: string
  description: string
  bottleneck: string
  additional: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'submitting' | 'success'

const EMPTY: FormValues = {
  name: '',
  email: '',
  organization: '',
  role: '',
  workloadType: '',
  baseModel: '',
  environment: '',
  hardware: '',
  contextLength: '',
  objective: '',
  stage: '',
  description: '',
  bottleneck: '',
  additional: '',
  consent: false,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const FIELD_ORDER: (keyof FormValues)[] = [
  'name',
  'email',
  'workloadType',
  'environment',
  'objective',
  'stage',
  'description',
  'consent',
]

function validateField(field: keyof FormValues, values: FormValues): string | undefined {
  const v = typeof values[field] === 'string' ? (values[field] as string).trim() : ''
  switch (field) {
    case 'name':
      return v ? undefined : 'Please enter your name.'
    case 'email':
      if (!v) return 'Please enter your work email.'
      return EMAIL_RE.test(v) ? undefined : 'Please enter a valid email address.'
    case 'workloadType':
      return v ? undefined : 'Please choose a workload type.'
    case 'environment':
      return v ? undefined : 'Please choose a deployment environment.'
    case 'objective':
      return v ? undefined : 'Please choose a primary objective.'
    case 'stage':
      return v ? undefined : 'Please choose your current development stage.'
    case 'description':
      return v ? undefined : 'Please describe the workload or system.'
    case 'consent':
      return values.consent ? undefined : 'Please confirm you can be contacted about this enquiry.'
    default:
      return undefined
  }
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values)
    if (error) errors[field] = error
  }
  return errors
}

function initialFromConfig(config: DeploymentConfig): FormValues {
  return {
    ...EMPTY,
    workloadType: config.workloadType,
    environment: config.environment,
    objective: config.priority,
    stage: config.stage,
  }
}

const labelClass = 'block text-[11px] font-medium uppercase tracking-[0.14em] text-[#A1A9BF]'

interface Props {
  /** Configuration chosen in section 04; used to pre-fill the technical fields. */
  config: DeploymentConfig
}

/**
 * The deployment enquiry form.
 *
 * Fully client-controlled so values survive a failed submission, and technical
 * fields pre-fill from the configuration explorer (section 04) so what a visitor
 * configured is what they submit. Submission goes through the same real
 * `submitInquiry` boundary as /contact — a success panel appears only when the
 * backend confirms acceptance; a failed send keeps every value and reports a
 * recoverable error. No credentials are read or sent.
 */
export function DeploymentEnquiryForm({ config }: Props) {
  const [values, setValues] = useState<FormValues>(() => initialFromConfig(config))
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [submitted, setSubmitted] = useState(false)
  const [resultError, setResultError] = useState<string | null>(null)
  const [reference, setReference] = useState('')

  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)

  // Re-sync the technical fields whenever the explorer configuration changes.
  // The config object is rebuilt only on an explorer selection, so this never
  // clobbers an unrelated edit.
  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      workloadType: config.workloadType || prev.workloadType,
      environment: config.environment || prev.environment,
      objective: config.priority || prev.objective,
      stage: config.stage || prev.stage,
    }))
  }, [config])

  const submitting = status === 'submitting'

  function update(field: keyof FormValues, raw: string) {
    const next = { ...values, [field]: raw }
    setValues(next)
    if (submitted) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }))
    }
  }

  function toggleConsent() {
    const next = { ...values, consent: !values.consent }
    setValues(next)
    if (submitted) {
      setErrors((prev) => ({ ...prev, consent: validateField('consent', next) }))
    }
  }

  function blur(field: keyof FormValues) {
    if (submitted || values[field] !== '' || field === 'consent') {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }))
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    setSubmitted(true)
    setResultError(null)

    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      el?.focus()
      return
    }

    setStatus('submitting')

    const result = await submitInquiry({
      name: values.name.trim(),
      email: values.email.trim(),
      organization: values.organization.trim(),
      reason: 'Custom Deployment Enquiry',
      subject: `Custom deployment enquiry — ${optionLabel(workloadTypes, values.workloadType)}`,
      message: composeMessage(values),
      inquiryType: 'deploy',
    })

    if (result.ok) {
      setStatus('success')
      setReference(result.reference)
      setValues(initialFromConfig(config))
      setErrors({})
      setSubmitted(false)
      requestAnimationFrame(() => successRef.current?.focus())
    } else {
      setStatus('idle')
      setResultError(
        result.error ?? 'Something went wrong while sending your enquiry. Please try again.',
      )
      requestAnimationFrame(() => errorRef.current?.focus())
    }
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="flex flex-col justify-center rounded-sm border border-white/[0.1] bg-[#0D1020] p-8 text-center outline-none sm:p-10"
      >
        <span
          aria-hidden="true"
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#398BFF]/40 bg-[#398BFF]/10"
        >
          <CheckCircle2 className="h-6 w-6 text-[#9FB3FF]" strokeWidth={1.6} />
        </span>
        <h3 className="mt-6 font-display text-2xl tracking-[-0.01em] text-[#F7F8FF]">
          Enquiry received
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
          Thank you — your enquiry was accepted. We'll follow up at the email
          address you provided.
        </p>
        {reference ? (
          <p className="mt-5 font-mono text-[10px] tracking-[0.2em] text-[#6C7A99] uppercase">
            Reference · {reference}
          </p>
        ) : null}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              setStatus('idle')
              setReference('')
            }}
            className="font-mono text-[10px] tracking-[0.2em] text-[#9FB3FF] uppercase underline-offset-4 transition-colors hover:text-[#F7F8FF] hover:underline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    )
  }

  const errorCount = Object.keys(errors).length

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="rounded-sm border border-white/[0.1] bg-[#0D1020] p-6 sm:p-8"
    >
      {resultError ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-sm border border-[#FF8098]/40 bg-[#FF8098]/[0.07] p-4 outline-none"
        >
          <TriangleAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8098]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <p className="text-sm leading-[1.6] text-[#FFC2CE] text-pretty">
            {resultError} Your details have been kept below — nothing was sent.
          </p>
        </div>
      ) : null}

      {submitted && errorCount > 0 ? (
        <p role="alert" className="mb-6 text-sm text-[#FFC2CE]">
          Please review {errorCount} field{errorCount > 1 ? 's' : ''} below.
        </p>
      ) : null}

      <fieldset className="space-y-5">
        <legend className="mb-1 font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          Your details
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="dep-name" label="Full name" error={errors.name} required>
            <input
              id="dep-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={(e) => update('name', e.target.value)}
              onBlur={() => blur('name')}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'dep-name-error' : undefined}
              className={inputClass(!!errors.name)}
            />
          </Field>

          <Field id="dep-email" label="Work email" error={errors.email} required>
            <input
              id="dep-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@organization.com"
              value={values.email}
              onChange={(e) => update('email', e.target.value)}
              onBlur={() => blur('email')}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'dep-email-error' : undefined}
              className={inputClass(!!errors.email)}
            />
          </Field>

          <Field id="dep-organization" label="Organization" error={errors.organization}>
            <input
              id="dep-organization"
              name="organization"
              type="text"
              autoComplete="organization"
              placeholder="Company, institution, or independent"
              value={values.organization}
              onChange={(e) => update('organization', e.target.value)}
              className={inputClass(false)}
            />
          </Field>

          <Field id="dep-role" label="Role" error={errors.role}>
            <input
              id="dep-role"
              name="role"
              type="text"
              autoComplete="organization-title"
              placeholder="e.g. ML engineer, CTO"
              value={values.role}
              onChange={(e) => update('role', e.target.value)}
              className={inputClass(false)}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-8 space-y-5 border-t border-white/[0.08] pt-8">
        <legend className="mb-1 font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          The workload
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id="dep-workload"
            name="workloadType"
            label="Workload type"
            required
            placeholder="Select a workload type"
            options={workloadTypes}
            value={values.workloadType}
            error={errors.workloadType}
            onChange={(v) => update('workloadType', v)}
            onBlur={() => blur('workloadType')}
          />

          <SelectField
            id="dep-environment"
            name="environment"
            label="Deployment environment"
            required
            placeholder="Select an environment"
            options={deploymentEnvironments}
            value={values.environment}
            error={errors.environment}
            onChange={(v) => update('environment', v)}
            onBlur={() => blur('environment')}
          />

          <Field id="dep-basemodel" label="Base model" error={errors.baseModel}>
            <input
              id="dep-basemodel"
              name="baseModel"
              type="text"
              placeholder="e.g. Qwen3-1.7B"
              value={values.baseModel}
              onChange={(e) => update('baseModel', e.target.value)}
              className={inputClass(false)}
            />
          </Field>

          <Field id="dep-hardware" label="Available hardware" error={errors.hardware}>
            <input
              id="dep-hardware"
              name="hardware"
              type="text"
              placeholder="e.g. 1× A100 80GB, CPU-only"
              value={values.hardware}
              onChange={(e) => update('hardware', e.target.value)}
              className={inputClass(false)}
            />
          </Field>

          <SelectField
            id="dep-objective"
            name="objective"
            label="Primary objective"
            required
            placeholder="Select a primary objective"
            options={evaluationPriorities}
            value={values.objective}
            error={errors.objective}
            onChange={(v) => update('objective', v)}
            onBlur={() => blur('objective')}
          />

          <SelectField
            id="dep-stage"
            name="stage"
            label="Current development stage"
            required
            placeholder="Select a stage"
            options={developmentStages}
            value={values.stage}
            error={errors.stage}
            onChange={(v) => update('stage', v)}
            onBlur={() => blur('stage')}
          />

          <div className="sm:col-span-2">
            <Field id="dep-context" label="Approximate context length" error={errors.contextLength}>
              <input
                id="dep-context"
                name="contextLength"
                type="text"
                placeholder="e.g. 32k tokens, or a document-scale estimate"
                value={values.contextLength}
                onChange={(e) => update('contextLength', e.target.value)}
                className={inputClass(false)}
              />
            </Field>
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-8 space-y-5 border-t border-white/[0.08] pt-8">
        <legend className="mb-1 font-mono text-[9px] tracking-[0.25em] text-[#6C7A99] uppercase">
          The detail
        </legend>

        <Field id="dep-description" label="Project description" error={errors.description} required>
          <textarea
            id="dep-description"
            name="description"
            rows={5}
            placeholder="What the system does over time, and what you are trying to decide or build..."
            value={values.description}
            onChange={(e) => update('description', e.target.value)}
            onBlur={() => blur('description')}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? 'dep-description-error' : undefined}
            className={`${inputClass(!!errors.description)} min-h-[130px] resize-y`}
          />
        </Field>

        <Field id="dep-bottleneck" label="Current bottleneck" error={errors.bottleneck}>
          <textarea
            id="dep-bottleneck"
            name="bottleneck"
            rows={3}
            placeholder="The limit you are working against — memory, latency, cost, or scale..."
            value={values.bottleneck}
            onChange={(e) => update('bottleneck', e.target.value)}
            className={`${inputClass(false)} min-h-[96px] resize-y`}
          />
        </Field>

        <Field id="dep-additional" label="Additional requirements" error={errors.additional}>
          <textarea
            id="dep-additional"
            name="additional"
            rows={3}
            placeholder="Anything else that would shape a deployment discussion..."
            value={values.additional}
            onChange={(e) => update('additional', e.target.value)}
            className={`${inputClass(false)} min-h-[96px] resize-y`}
          />
        </Field>
      </fieldset>

      <div className="mt-8 border-t border-white/[0.08] pt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id="dep-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={toggleConsent}
            onBlur={() => blur('consent')}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? 'dep-consent-error' : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-[#242A40] accent-[#398BFF]"
          />
          <span className="text-[13px] leading-[1.6] text-[#A1A9BF]">
            I understand this enquiry is sent to AVIKRAT's enquiry endpoint, and I
            can be contacted at the email address above about it.
            <span className="ml-1 text-[#398BFF]" aria-hidden="true">
              *
            </span>
          </span>
        </label>
        {errors.consent ? (
          <p id="dep-consent-error" className="mt-1.5 text-xs text-[#FF8098]">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          aria-label={submitting ? 'Submitting enquiry' : undefined}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#55A6FF] to-[#8657FF] px-7 py-3 text-white transition-[filter,box-shadow,transform] duration-150 hover:brightness-110 hover:shadow-[0_0_40px_rgba(134,87,255,0.28)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100 disabled:hover:shadow-none"
        >
          {submitting ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
            />
          ) : null}
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            {submitting ? 'Submitting' : 'Submit Deployment Enquiry'}
          </span>
          {!submitting ? (
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          ) : null}
        </button>

        <p className="max-w-[280px] text-[11px] leading-[1.6] text-[#6C7A99]">
          Required fields marked *. Your details are sent to AVIKRAT's enquiry
          endpoint and never silently discarded.
        </p>
      </div>
    </form>
  )
}

function composeMessage(values: FormValues): string {
  const lines: string[] = []
  lines.push(`Workload type: ${optionLabel(workloadTypes, values.workloadType)}`)
  if (values.baseModel.trim()) lines.push(`Base model: ${values.baseModel.trim()}`)
  lines.push(`Deployment environment: ${optionLabel(deploymentEnvironments, values.environment)}`)
  if (values.hardware.trim()) lines.push(`Available hardware: ${values.hardware.trim()}`)
  if (values.contextLength.trim())
    lines.push(`Approximate context length: ${values.contextLength.trim()}`)
  lines.push(`Primary objective: ${optionLabel(evaluationPriorities, values.objective)}`)
  lines.push(`Current development stage: ${optionLabel(developmentStages, values.stage)}`)
  if (values.role.trim()) lines.push(`Role: ${values.role.trim()}`)

  lines.push('', 'Project description:', values.description.trim())

  if (values.bottleneck.trim()) {
    lines.push('', 'Current bottleneck:', values.bottleneck.trim())
  }
  if (values.additional.trim()) {
    lines.push('', 'Additional requirements:', values.additional.trim())
  }

  return lines.join('\n')
}

function inputClass(hasError: boolean): string {
  const base =
    'w-full rounded-sm border bg-[#0B0E1C] px-3.5 py-3 text-sm text-[#F7F8FF] placeholder:text-[#5D6784] outline-none transition-colors'
  return hasError
    ? `${base} border-[#FF8098]/70 focus:border-[#FF8098] focus:ring-2 focus:ring-[#FF8098]/25`
    : `${base} border-[#242A40] focus:border-[#398BFF] focus:ring-2 focus:ring-[#398BFF]/25`
}

interface FieldProps {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

function Field({ id, label, error, required = false, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? (
          <span className="ml-1 text-[#398BFF]" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-[#5D6784] normal-case">Optional</span>
        )}
        {required ? <span className="sr-only"> (required)</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#FF8098]">
          {error}
        </p>
      ) : null}
    </div>
  )
}

interface SelectFieldProps {
  id: string
  name: string
  label: string
  placeholder: string
  options: DeployOption[]
  value: string
  error?: string
  required?: boolean
  onChange: (value: string) => void
  onBlur: () => void
}

function SelectField({
  id,
  name,
  label,
  placeholder,
  options,
  value,
  error,
  required = false,
  onChange,
  onBlur,
}: SelectFieldProps) {
  return (
    <Field id={id} label={label} error={error} required={required}>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass(!!error)} appearance-none pr-10 ${value ? '' : 'text-[#5D6784]'}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.id} value={option.id} className="text-[#F7F8FF]">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6C7A99]"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
    </Field>
  )
}
