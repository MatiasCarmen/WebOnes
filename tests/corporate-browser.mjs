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
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true,
})
const errors = []
const checks = []
const expectedNotFoundUrl = new URL('/route-does-not-exist', origin).href

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  await page.addInitScript(() => {
    window.__layoutShifts = []
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__layoutShifts.push(entry.value)
      }
    }).observe({ type: 'layout-shift', buffered: true })
  })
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

  const resizePage = await browser.newPage({ viewport: { width: 320, height: 780 } })
  resizePage.on('pageerror', (error) => errors.push(error.message))
  resizePage.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await resizePage.addInitScript(() => {
    window.__layoutShifts = []
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__layoutShifts.push(entry.value)
    }).observe({ type: 'layout-shift', buffered: true })
  })
  await resizePage.route('**/*.woff2', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 250))
    await route.continue()
  })
  await resizePage.goto(origin, { waitUntil: 'domcontentloaded' })
  const compactHero = await resizePage.evaluate(() => {
    const art = document.querySelector('.art').getBoundingClientRect()
    const primary = document.querySelector('.hero .button').getBoundingClientRect()
    const secondary = document.querySelector('.hero .secondary').getBoundingClientRect()
    return { art: { width: art.width, height: art.height }, primary: { top: primary.top, bottom: primary.bottom, left: primary.left, right: primary.right }, secondary: { top: secondary.top, bottom: secondary.bottom }, width: document.documentElement.scrollWidth }
  })
  assert(compactHero.art.width > 0 && compactHero.art.height > 0, 'hero artwork must reserve space at 320px')
  assert(compactHero.secondary.top >= compactHero.primary.bottom, 'hero actions must keep a stable stacked order at 320px')
  assert.equal(compactHero.width, 320, 'home must not overflow at 320px')
  await resizePage.setViewportSize({ width: 390, height: 844 })
  await resizePage.evaluate(() => document.fonts.ready)
  const resizedHero = await resizePage.evaluate(() => {
    const art = document.querySelector('.art').getBoundingClientRect()
    const button = document.querySelector('.power').getBoundingClientRect()
    const toggle = document.querySelector('.switch-line').getBoundingClientRect()
    return { width: document.documentElement.scrollWidth, art: art.height, artWidth: art.width, buttonWidth: button.width, toggleInside: toggle.left >= art.left && toggle.right <= art.right && toggle.bottom <= innerHeight }
  })
  assert.equal(resizedHero.width, 390, 'home must reflow without horizontal overflow at 390px')
  assert(resizedHero.art > 0 && resizedHero.buttonWidth === resizedHero.artWidth)
  assert(resizedHero.toggleInside, 'power toggle must remain inside the art at 390px')
  const mobileShifts = await resizePage.evaluate(() => window.__layoutShifts.reduce((sum, shift) => sum + shift, 0))
  assert(mobileShifts < 0.1, `mobile home layout shift should stay below 0.1 (observed ${mobileShifts})`)
  await resizePage.locator('.power').click()
  assert.equal(await resizePage.locator('.power').getAttribute('aria-pressed'), 'false')
  checks.push({ action: '320px reflow, resize during font load, hero space and CLS', status: 'passed', mobileShifts })
  await resizePage.close()

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(`${origin}/servicios/consultoria`)
  const consultingColumns = await page.locator('.detail-layout').evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length,
  )
  const consultingDiagram = await page.locator('.detail-art').boundingBox()
  assert.equal(consultingColumns, 1)
  assert(consultingDiagram.width >= 300 && consultingDiagram.height >= 100)
  await page.goto(`${origin}/servicios/automatizacion`)
  const automationOrder = await page.evaluate(() => {
    const title = document.querySelector('.detail-layout h1').getBoundingClientRect()
    const diagram = document.querySelector('.detail-layout > .detail-art').getBoundingClientRect()
    return title.bottom <= diagram.top
  })
  assert.equal(automationOrder, true, 'automation mobile page must show title before its diagram')
  const stepsDisclosure = page.locator('.process-detail').first()
  await stepsDisclosure.locator('summary').click()
  assert.match(await stepsDisclosure.locator('summary').innerText(), /Ocultar pasos/)
  const disclosureFlow = await stepsDisclosure.evaluate((details) => details.previousElementSibling.getBoundingClientRect().bottom <= details.getBoundingClientRect().top)
  assert.equal(disclosureFlow, true, 'diagram steps must expand below the diagram')

  await page.goto(`${origin}/servicios`)
  const menu = page.locator('header details.mobile-menu')
  assert(await menu.locator('summary').isVisible())
  await menu.locator('summary').focus()
  await page.keyboard.press('Enter')
  assert.equal(await menu.evaluate((element) => element.open), true)
  await page.emulateMedia({ forcedColors: 'active' })
  assert.equal(await menu.locator('summary span').evaluate((element) => getComputedStyle(element).color), 'rgb(0, 0, 0)')
  await page.keyboard.press('Escape')
  assert.equal(await menu.evaluate((element) => element.open), false)
  assert.equal(await menu.locator('summary').evaluate((element) => element === document.activeElement), true)
  await page.emulateMedia({ forcedColors: 'none' })
  await menu.locator('summary').focus()
  await page.keyboard.press('Enter')
  await menu.getByRole('link', { name: 'Soluciones', exact: true }).click()
  assert.equal(new URL(page.url()).pathname, '/soluciones')
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), true)
  checks.push({ action: 'mobile menu keyboard, Escape, forced colors and route', status: 'passed' })

  await page.goto(`${origin}/route-does-not-exist`)
  assert.equal(await page.locator('h1').textContent(), 'Esta ruta no está en el mapa.')
  await page.goto(`${origin}/contacto`)
  assert.equal(await page.locator('.quote-steps li').count(), 3)
  assert.equal(await page.locator('input,textarea,form,button[type="submit"]').count(), 0)
  await page.setViewportSize({ width: 320, height: 780 })
  for (const route of ['/servicios', '/servicios/automatizacion', '/nosotros', '/contacto']) {
    await page.goto(`${origin}${route}`)
    await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important } p { margin-bottom: 2em !important }' })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth), true, `${route} must reflow at 320px with WCAG text spacing`)
  }
  assert.deepEqual(errors, [])

  const report = { browser: browser.version(), routes: checks, consoleErrors: errors, notFound: true, quoteFlow: 'informational only; no form or data collection' }
  await mkdir('evidencias', { recursive: true })
  await writeFile('evidencias/qa-corporate.json', JSON.stringify(report, null, 2) + '\n')
  console.log(JSON.stringify(report, null, 2))
} finally {
  await browser.close()
}
