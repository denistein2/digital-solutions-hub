import { createHmac } from 'node:crypto'
import { z } from 'zod'
import type { Lead } from './lead-schema'

const receiptSchema = z.object({ received: z.literal(true), receiptId: z.string().trim().min(1).max(128) })

export type LeadDelivery = (lead: Lead) => Promise<boolean>

export function configuredDelivery(env: Record<string, string | undefined> = process.env, send: typeof fetch = fetch): LeadDelivery | null {
  const { LEAD_INTAKE_URL, LEAD_INTAKE_TOKEN, LEAD_IDEMPOTENCY_SECRET, LEAD_ALLOWED_ORIGIN } = env
  if (env.LEAD_INTAKE_ENABLED !== 'true' || !LEAD_INTAKE_URL || !LEAD_INTAKE_TOKEN || !LEAD_IDEMPOTENCY_SECRET || LEAD_IDEMPOTENCY_SECRET.length < 32) return null

  if (!LEAD_ALLOWED_ORIGIN || !URL.canParse(LEAD_ALLOWED_ORIGIN) || new URL(LEAD_ALLOWED_ORIGIN).origin !== LEAD_ALLOWED_ORIGIN) return null

  const endpoint = URL.canParse(LEAD_INTAKE_URL) ? new URL(LEAD_INTAKE_URL) : null
  if (!endpoint || endpoint.protocol !== 'https:' || endpoint.username || endpoint.password) return null

  return async lead => {
    const key = createHmac('sha256', LEAD_IDEMPOTENCY_SECRET)
      .update(JSON.stringify([lead.email, lead.interest])).digest('hex')

    const response = await send(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + LEAD_INTAKE_TOKEN,
        'Idempotency-Key': key,
      },
      body: JSON.stringify(lead),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })

    if (response.status !== 200 && response.status !== 201) return false
    return receiptSchema.safeParse(await response.json()).success
  }
}
