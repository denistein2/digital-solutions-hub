import { leadSchema } from './lead-schema'
import type { LeadDelivery } from './lead-delivery'

const maxBody = 8192
const response = (status: number, code: string) => Response.json({ code }, { status, headers: { 'Cache-Control': 'no-store' } })

export function createLeadHandler(deliver: LeadDelivery | null, trustedOrigin?: string) {
  const windowMs = 60_000
  let windowStart = Date.now()
  let attempts = 0

  return async (request: Request) => {
    if (!deliver) return response(503, 'unavailable')
    const siteOrigin = trustedOrigin && URL.canParse(trustedOrigin) ? new URL(trustedOrigin).origin : new URL(request.url).origin
    if (request.headers.get('origin') !== siteOrigin) return response(403, 'origin')
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return response(415, 'format')
    if (Date.now() - windowStart >= windowMs) {
      windowStart = Date.now()
      attempts = 0
    }
    if (++attempts > 30) return response(429, 'rate_limited')
    if (Number(request.headers.get('content-length')) > maxBody) return response(413, 'too_large')

    const reader = request.body?.getReader()
    if (!reader) return response(400, 'invalid')
    let body = ''
    let bytes = 0
    let payload: unknown
    const decoder = new TextDecoder('utf-8', { fatal: true })
    try {
      for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
        bytes += chunk.value.byteLength
        if (bytes > maxBody) {
          await reader.cancel()
          return response(413, 'too_large')
        }
        body += decoder.decode(chunk.value, { stream: true })
      }
      payload = JSON.parse(body + decoder.decode())
    } catch {
      return response(400, 'invalid')
    }

    const parsed = leadSchema.safeParse(payload)
    if (!parsed.success) return response(400, 'invalid')
    const { website, ...lead } = parsed.data
    void website
    try {
      if (await deliver(lead)) return response(200, 'received')
    } catch {
      // The upstream response may contain personal data. Record only the event.
    }
    console.error('lead_delivery_failed')
    return response(502, 'delivery_failed')
  }
}
