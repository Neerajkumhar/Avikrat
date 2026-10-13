import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowUpRight, CheckCircle2, ChevronDown, TriangleAlert } from 'lucide-react'
import { submitInquiry } from '../../services/submitInquiry'
import { contactReasons, reasonToInquiryType, type ContactReason } from '../../data/contact'

interface FormValues {
  name: string
  email: string
  organization: string
  reason: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'submitting' | 'success'

const EMPTY: FormValues = {
  name: '',
  email: '',
  organization: '',
  reason: '',
  subject: '',
  message: '',
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(field: keyof FormValues, values: FormValues): string | undefined {
  const v = values[field].trim()
  switch (field) {
    case 'name':
      return v ? undefined : 'Please enter your name.'
    case 'email':
      if (!v) return 'Please enter your work email.'
      return EMAIL_RE.test(v) ? undefined : 'Please enter a valid email address.'
    case 'reason':
      return v ? undefined : 'Please choose a reason for contacting us.'
    case 'subject':
      return v ? undefined : 'Please add a subject.'
    case 'message':
      return v ? undefined : 'Please include a short message.'
    default:
      return undefined
  }
}

function validate(values: FormValues): FormErrors {
  const fields: (keyof FormValues)[] = ['name', 'email', 'reason', 'subject', 'message']
  const errors: FormErrors = {}
  for (const field of fields) {
    const error = validateField(field, values)
    if (error) errors[field] = error
  }
  return errors
}

const FIELD_ORDER: (keyof FormValues)[] = ['name', 'email', 'reason', 'subject', 'message']

const labelClass = 'block text-[11px] font-medium uppercase tracking-[0.14em] text-[#A1A9BF]'

/**
 * Contact form.
 *
 * Fully client-controlled so values survive a failed submission. Validation is
 * local and explicit (the browser's default popups are disabled with
 * `noValidate`) because the messages must be localised, associated with their
 * fields via `aria-describedby`, and focusable. Submission goes through the
 * real `submitInquiry` boundary; a success panel is shown only when the service
 * reports a genuine acceptance.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [submitted, setSubmitted] = useState(false)
  const [resultError, setResultError] = useState<string | null>(null)
  const [reference, setReference] = useState('')

  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const errorRef = useRef<HTMLDivElement>(null)

  const submitting = status === 'submitting'

  function update(field: keyof FormValues, raw: string) {
    const next = { ...values, [field]: raw }
    setValues(next)
    if (submitted) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }))
    }
  }

  function blur(field: keyof FormValues) {
    if (submitted || values[field] !== '') {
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
      reason: values.reason,
      subject: values.subject.trim(),
      message: values.message.trim(),
      inquiryType: reasonToInquiryType[values.reason as ContactReason] ?? 'general',
    })

    if (result.ok) {
      setStatus('success')
      setReference(result.reference)
      setValues(EMPTY)
      setErrors({})
      setSubmitted(false)
      requestAnimationFrame(() => successRef.current?.focus())
    } else {
      setStatus('idle')
      setResultError(
        result.error ?? 'Something went wrong while sending your message. Please try again.',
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
        className="flex h-full flex-col justify-center rounded-sm border border-white/[0.1] bg-[#0D1020] p-8 text-center outline-none sm:p-10"
      >
        <span
          aria-hidden="true"
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#398BFF]/40 bg-[#398BFF]/10"
        >
          <CheckCircle2 className="h-6 w-6 text-[#9FB3FF]" strokeWidth={1.6} />
        </span>
        <h3 className="mt-6 font-display text-2xl tracking-[-0.01em] text-[#F7F8FF]">
          Message sent
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-[1.7] text-[#A1A9BF] text-pretty">
          Thank you — your message was accepted. We'll follow up at the email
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
            Send another message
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

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full name" error={errors.name} required>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            onBlur={() => blur('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputClass(!!errors.name)}
          />
        </Field>

        <Field id="contact-email" label="Work email" error={errors.email} required>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@organization.com"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => blur('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputClass(!!errors.email)}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="contact-organization" label="Organization" error={errors.organization}>
            <input
              id="contact-organization"
              name="organization"
              type="text"
              autoComplete="organization"
              placeholder="Company, institution, or independent"
              value={values.organization}
              onChange={(e) => update('organization', e.target.value)}
              className={inputClass(false)}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id="contact-reason" label="Reason for contacting" error={errors.reason} required>
            <div className="relative">
              <select
                id="contact-reason"
                name="reason"
                value={values.reason}
                onChange={(e) => update('reason', e.target.value)}
                onBlur={() => blur('reason')}
                aria-invalid={!!errors.reason}
                aria-describedby={errors.reason ? 'contact-reason-error' : undefined}
                className={`${inputClass(!!errors.reason)} appearance-none pr-10 ${
                  values.reason ? '' : 'text-[#5D6784]'
                }`}
              >
                <option value="" disabled>
                  Select a reason
                </option>
                {contactReasons.map((reason) => (
                  <option key={reason} value={reason} className="text-[#F7F8FF]">
                    {reason}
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
        </div>

        <div className="sm:col-span-2">
          <Field id="contact-subject" label="Subject" error={errors.subject} required>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              value={values.subject}
              onChange={(e) => update('subject', e.target.value)}
              onBlur={() => blur('subject')}
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className={inputClass(!!errors.subject)}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id="contact-message" label="Message" error={errors.message} required>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              placeholder="Describe the question, workload, or idea you'd like to explore..."
              value={values.message}
              onChange={(e) => update('message', e.target.value)}
              onBlur={() => blur('message')}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className={`${inputClass(!!errors.message)} min-h-[140px] resize-y`}
            />
          </Field>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          aria-label={submitting ? 'Sending message' : undefined}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#55A6FF] to-[#8657FF] px-7 py-3 text-white transition-[filter,box-shadow,transform] duration-150 hover:brightness-110 hover:shadow-[0_0_40px_rgba(134,87,255,0.28)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100 disabled:hover:shadow-none"
        >
          {submitting ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
            />
          ) : null}
          <span className="font-display text-xs tracking-[0.22em] uppercase">
            {submitting ? 'Sending' : 'Send Message'}
          </span>
          {!submitting ? (
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          ) : null}
        </button>

        <p className="max-w-[260px] text-[11px] leading-[1.6] text-[#6C7A99]">
          Required fields marked *. Your details are sent to AVIKRAT's contact
          endpoint and never silently discarded.
        </p>
      </div>
    </form>
  )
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
