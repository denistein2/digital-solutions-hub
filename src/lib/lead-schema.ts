import { z } from 'zod'
import { products } from './site'

import { campaignKeys, campaignPattern, maxCampaignLength } from './campaign'

const campaignValue = z.string().trim().max(maxCampaignLength).regex(campaignPattern)
const interests = ['outra', ...products.map(product => product.slug)] as const

export const leadSchema = z.strictObject({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(120),
  email: z.email().trim().toLowerCase().max(160),
  whatsapp: z.string().trim().max(24).refine(value => !value || (/^\+?[\d ().-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, '')))),
  sector: z.string().trim().max(100),
  interest: z.enum(interests),
  difficulty: z.string().trim().max(800),
  source: z.enum(['site', 'indicacao', 'busca', 'redes-sociais', 'outro']),
  campaign: z.partialRecord(z.enum(campaignKeys), campaignValue),
  website: z.literal(''),
})

export type Lead = Omit<z.infer<typeof leadSchema>, 'website'>
