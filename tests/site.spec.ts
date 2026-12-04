import { test, expect } from '@playwright/test'

const routes = ['/', '/solucoes', '/produtos', '/produtos/funnel-maker', '/produtos/erp-food-control',
  '/produtos/service-desk', '/produtos/agent-factory', '/produtos/agent-content', '/sobre', '/contato', '/blog', '/privacidade']

test('all pages render with canonical, unique title and valid internal links', async ({ page, request }) => {
  const titles = new Set<string>()
  const links = new Set<string>()
  for (const route of routes) {
    expect((await page.goto(route))?.status()).toBe(200)
    await expect(page.locator('main h1')).toHaveCount(1)
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(new URL(canonical!).pathname).toBe(route)
    const title = await page.title()
    expect(titles.has(title)).toBe(false)
    titles.add(title)
    const hrefs = await page.locator('main a[href^="/"], header a[href^="/"], footer a[href^="/"]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href') || '/'))
    hrefs.forEach(href => links.add(href))
  }
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200)
  expect((await request.get('/produto-inexistente')).status()).toBe(404)
  for (const route of ['/robots.txt', '/sitemap.xml', '/social.png', '/icon.svg']) expect((await request.get(route)).status()).toBe(200)
})

test('mobile menu navigates and closes, hero CTA carries the selected product', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.locator('summary').click()
  await page.getByRole('navigation', { name: 'Principal para celular' }).getByRole('link', { name: 'Produtos' }).click()
  await expect(page).toHaveURL(/\/produtos$/)
  await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open', '')
  await page.goto('/')
  await page.getByRole('link', { name: 'Agendar demonstração' }).click()
  await expect(page.getByLabel('Solução de interesse')).toHaveValue('funnel-maker')
  await expect(page.getByRole('button', { name: 'Enviar solicitação' })).toBeDisabled()
  await expect(page.getByText('Captação indisponível', { exact: false })).toBeVisible()
})

test('preview endpoint returns a genuine unavailable status', async ({ request, baseURL }) => {
  const result = await request.post('/api/leads', { headers: { Origin: new URL(baseURL!).origin }, data: { placeholder: true } })
  expect(result.status()).toBe(503)
  expect(await result.json()).toEqual({ code: 'unavailable' })
})

for (const viewport of [{ width: 375, height: 812 }, { width: 768, height: 1024 }, { width: 1440, height: 1000 }]) {
  test('responsive layout at ' + viewport.width, async ({ page }) => {
    await page.setViewportSize(viewport)
    for (const route of ['/', '/produtos/funnel-maker', '/contato']) {
      await page.goto(route)
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
      if (process.env.QA_SCREENSHOTS) {
        const pageName = route === '/' ? 'home' : route.split('/').at(-1)
        await page.screenshot({ path: process.env.QA_SCREENSHOTS + '/' + pageName + '-' + viewport.width + '.png', fullPage: true, animations: 'disabled' })
      }
    }
  })
}

test('enabled form validates entries, retains campaign context, and confirms only receipt', async ({ page }) => {
  const testUrl = process.env.QA_ENABLED_URL
  test.skip(!testUrl, 'Requires isolated form fixture server')
  let submissions = 0
  await page.route('**/api/leads', async route => {
    submissions++
    const input = route.request().postDataJSON()
    expect(input.campaign).toEqual({ utm_source: 'ensaio' })
    expect(input.interest).toBe('funnel-maker')
    await route.fulfill({
      status: submissions === 1 ? 502 : 200,
      json: { code: submissions === 1 ? 'delivery_failed' : 'received' },
    })
  })
  await page.goto(testUrl + '/?utm_source=ensaio')
  await page.getByRole('link', { name: 'Agendar demonstração' }).click()
  const send = page.getByRole('button', { name: 'Enviar solicitação' })
  await send.click()
  expect(submissions).toBe(0)
  await page.getByLabel('Nome (obrigatório)').fill('Pessoa Teste')
  await page.getByLabel('Empresa (obrigatório)').fill('Empresa Teste')
  await page.getByLabel('E-mail (obrigatório)').fill('pessoa@example.com')
  await page.getByLabel('WhatsApp', { exact: true }).fill('123')
  await send.click()
  await expect(page.getByText('Informe um WhatsApp válido', { exact: false })).toBeVisible()
  expect(submissions).toBe(0)
  await page.getByLabel('WhatsApp', { exact: true }).clear()
  await send.click()
  await expect(page.getByText('Não foi possível confirmar o recebimento', { exact: false })).toBeVisible()
  await expect(page.getByLabel('Nome (obrigatório)')).toHaveValue('Pessoa Teste')
  await send.click()
  await expect(page.getByText('Solicitação recebida.', { exact: false })).toBeVisible()
  expect(submissions).toBe(2)
  await expect(page.getByLabel('Nome (obrigatório)')).toHaveValue('')
})
