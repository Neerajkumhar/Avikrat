import type { InquiryPayload, InquiryResult } from '../types'

/**
 * Contact submission boundary.
 *
 * A backend is REQUIRED and is deliberately NOT part of this frontend. This
 * function POSTs the inquiry as JSON to a same-origin endpoint and reports the
 * real outcome — it NEVER reports success without a JSON 2xx response from the
 * server. There is no simulated success path: if the backend is absent, the
 * visitor sees a recoverable error, not a fake acknowledgement.
 *
 * ── Required backend integration (the missing piece) ────────────────────────
 *   1. Implement `POST /api/contact` (or set `VITE_CONTACT_ENDPOINT` to another
 *      absolute or relative URL) that accepts the `InquiryPayload` JSON body.
 *   2. Respond 2xx with a JSON body: `{ "reference": "AVK-…" }`.
 *   3. Respond 4xx/5xx (or a non-JSON body) when it cannot accept the message.
 *   No credentials or secrets are read from or sent by the client.
 * ────────────────────────────────────────────────────────────────────────────
 */

const ENDPOINT: string =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '/api/contact'

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  if (!ENDPOINT) {
    return {
      ok: false,
      reference: '',
      code: 'not_configured',
      error: 'The contact endpoint is not configured.',
    }
  }

  let response: Response
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    return {
      ok: false,
      reference: '',
      code: 'network',
      error: 'The message could not be sent. Check your connection and try again.',
    }
  }

  // A single-page host that rewrites unknown routes to index.html would answer
  // 200 with HTML. Requiring a JSON content type keeps that from being mistaken
  // for acceptance.
  const contentType = response.headers.get('content-type') ?? ''
  if (!response.ok || !contentType.includes('application/json')) {
    return {
      ok: false,
      reference: '',
      code: 'server',
      error: 'The server could not accept your message right now. Please try again shortly.',
    }
  }

  let reference = ''
  try {
    const data = (await response.json()) as { reference?: unknown }
    if (typeof data.reference === 'string' && data.reference.trim()) {
      reference = data.reference.trim()
    }
  } catch {
    return {
      ok: false,
      reference: '',
      code: 'server',
      error: 'The server sent an unexpected response. Please try again shortly.',
    }
  }

  return {
    ok: true,
    reference: reference || `AVK-${Date.now().toString(36).toUpperCase()}`,
  }
}
