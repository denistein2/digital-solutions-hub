import { test } from 'node:test'
import assert from 'node:assert/strict'
import { leadSchema } from '../src/lib/lead-schema'
import { campaignFromUrl } from '../src/lib/campaign'
import { configuredDelivery } from '../src/lib/lead-delivery'
import { createLeadHandler } from '../src/lib/lead-http'

const sample = {
  name: ' Pessoa Teste ', company: 'Empresa Teste', email: 'TESTE@example.com',
  whatsapp: '(51) 99999-9999', sector: '', interest: 'funnel-maker',
  difficulty: '', source: 'site', campaign: { utm_source: 'ensaio' }, website: '',
}
const origin = 'https://stein.example'
const request = (value: unknown, from = origin) => new Request(origin + '/api/leads', {
  method: 'POST', headers: { Origin: from, 'Content-Type': 'application/json' },
  body: JSON.stringify(value),
})

test('normalizes lead fields and rejects invalid selections and campaign keys', () => {
  const data = leadSchema.parse(sample)
  assert.equal(data.email, 'teste@example.com')
  assert.equal(data.name, 'Pessoa Teste')
  assert.equal(leadSchema.safeParse({ ...sample, interest: 'unknown' }).success, false)
  assert.equal(leadSchema.safeParse({ ...sample, whatsapp: 'abc' }).success, false)
  assert.equal(leadSchema.safeParse({ ...sample, campaign: { private: '1' } }).success, false)
  assert.deepEqual(campaignFromUrl(new URL(origin + '/?utm_source=ensaio&utm_content=%3Cscript%3E&email=email')), { utm_source: 'ensaio' })
})

test('route fails closed, rejects cross-origin, honeypot and oversized bodies', async () => {
  assert.equal((await createLeadHandler(null)(request(sample))).status, 503)
  let deliveries = 0
  const handle = createLeadHandler(async () => { deliveries++; return true })
  assert.equal((await handle(request(sample, 'https://other.example'))).status, 403)
  assert.equal((await handle(request({ ...sample, website: 'spam' }))).status, 400)
  assert.equal((await handle(request({ ...sample, difficulty: 'x'.repeat(9000) }))).status, 413)
  assert.equal(deliveries, 0)
})

test('adapter accepts a receipt, fails on 202, and shares an idempotency key across retries', async () => {
  const env = {
    LEAD_INTAKE_ENABLED: 'true', LEAD_ALLOWED_ORIGIN: origin, LEAD_INTAKE_URL: 'https://crm.example/form',
    LEAD_INTAKE_TOKEN: 'test-fixture-token', LEAD_IDEMPOTENCY_SECRET: 'fixture-secret'.repeat(3),
  }
  const keys: string[] = []
  const deliver = configuredDelivery(env, async (_url, options) => {
    keys.push(new Headers(options?.headers).get('Idempotency-Key') || '')
    const body = JSON.parse(String(options?.body))
    assert.equal(body.email, 'teste@example.com')
    assert.equal(body.website, undefined)
    return Response.json({ received: true, receiptId: 'fixture' }, { status: keys.length < 3 ? 201 : 202 })
  })
  const handle = createLeadHandler(deliver)
  assert.equal((await handle(request(sample))).status, 200)
  assert.equal((await handle(request({ ...sample, email: 'teste@example.com' }))).status, 200)
  assert.equal((await handle(request(sample))).status, 502)
  assert.match(keys[0], /^[a-f0-9]{64}$/)
  assert.equal(new Set(keys).size, 1)
})

test('route never confirms a rejected or thrown delivery and bounds traffic', async () => {
  const reject = createLeadHandler(async () => { throw new Error('fixture') })
  assert.equal((await reject(request(sample))).status, 502)
  const handle = createLeadHandler(async () => true)
  for (let i = 0; i < 30; i++) assert.equal((await handle(request(sample))).status, 200)
  assert.equal((await handle(request(sample))).status, 429)
})
