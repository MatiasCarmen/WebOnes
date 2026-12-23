import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'

const { chromium } = await import(process.env.PLAYWRIGHT_PATH || 'playwright')
const origin = process.env.SITE_ORIGIN || 'http://127.0.0.1:4322'
const routes = [
  '/',
  '/servicios',
  '/servicios/desarrollo-software',
  '/servicios/automatizacion',
  '/servicios/consultoria',
  '/soluciones',
  '/proyectos',
  '/nosotros',
  '/contacto',
]
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/opt/google/chrome/chrome',
  headless: true,
})
const errors = []
const checks = []
const expectedNotFoundUrl = new URL('/route-does-not-exist', origin).href

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() !== 'error') return
    if (message.location().url === expectedNotFoundUrl) return
    errors.push(message.text())
  })
  await page.route('**/*', (request) => {
    if (new URL(request.request().url()).origin === origin) return request.continue()
    errors.push('Unexpected external request')
    return request.abort()
  })

  for (const route of routes) {
    const response = await page.goto(new URL(route, origin).href)
    assert.equal(response.status(), 200, `${route} should return 200`)
    assert.equal(await page.locator('html').getAttribute('lang'), 'es-PE')
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex,nofollow')
    const canonicalPath = route === '/' ? '/' : `${route}/`
    assert.equal(
      await page.locator('link[rel="canonical"]').getAttribute('href'),
      new URL(canonicalPath, 'https://webones.dev').href,
    )
    assert((await page.title()).includes('WebOnes'))
    checks.push({
      route,
      status: response.status(),
      canonical: await page.locator('link[rel="canonical"]').getAttribute('href'),
    })
  }

  await page.goto(origin)
  assert.equal(await page.locator('.primary-nav a[aria-current="page"]').getAttribute('href'), '/')
  await page.getByRole('link', { name: /Hablemos de tu proyecto/ }).click()
  assert.equal(new URL(page.url()).pathname, '/contacto')
  await page.goto(origin)
  await page.getByRole('link', { name: /Ver servicios/ }).click()
  assert.equal(new URL(page.url()).pathname, '/servicios')
  await page.goto(origin)
  const power = page.locator('.power')
  assert.equal(await power.getAttribute('aria-pressed'), 'true')
  await power.focus()
  await page.keyboard.press('Space')
  assert.equal(await power.getAttribute('aria-pressed'), 'false')
  await page.locator('.arrows button').nth(1).click()
  assert.equal(await page.textContent('#number'), '02')
  checks.push({ action: 'home CTAs, power keyboard, scene arrow', status: 'passed' })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(`${origin}/servicios/consultoria`)
  const consultingColumns = await page.locator('.detail-layout').evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length,
  )
  const consultingDiagram = await page.locator('.detail-art').boundingBox()
  assert.equal(consultingColumns, 1)
  assert(consultingDiagram.width >= 300 && consultingDiagram.height >= 100)

  await page.goto(`${origin}/servicios`)
  const menu = page.locator('header details.mobile-menu')
  assert(await menu.locator('summary').isVisible())
  await menu.locator('summary').focus()
  await page.keyboard.press('Enter')
  assert.equal(await menu.evaluate((element) => element.open), true)
  await menu.getByRole('link', { name: 'Soluciones', exact: true }).click()
  assert.equal(new URL(page.url()).pathname, '/soluciones')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), true)
  checks.push({ action: 'mobile menu with keyboard and route', status: 'passed' })

  await page.goto(`${origin}/route-does-not-exist`)
  assert.equal(await page.locator('h1').textContent(), 'Esta ruta no está en el mapa.')
  await page.goto(`${origin}/contacto`)
  assert.equal(await page.locator('.quote-steps li').count(), 3)
  assert.equal(await page.locator('input,textarea,form,button[type="submit"]').count(), 0)
  assert.deepEqual(errors, [])

  const report = { browser: browser.version(), routes: checks, consoleErrors: errors, notFound: true, quoteFlow: 'informational only; no form or data collection' }
  await mkdir('evidencias', { recursive: true })
  await writeFile('evidencias/qa-corporate.json', JSON.stringify(report, null, 2) + '\n')
  console.log(JSON.stringify(report, null, 2))
} finally {
  await browser.close()
}
