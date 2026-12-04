import { configuredDelivery } from '@/lib/lead-delivery'
import { createLeadHandler } from '@/lib/lead-http'

export const runtime = 'nodejs'
export const POST = createLeadHandler(configuredDelivery(), process.env.LEAD_ALLOWED_ORIGIN)
