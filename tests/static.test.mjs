import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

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
const routeFile = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}/index.html`)
const read = (file) => readFileSync(`dist/${file}`, 'utf8')
const files = readdirSync('dist', { recursive: true })
const html = read('index.html')

test('Rutas corporativas, encabezado principal y enlaces internos', () => {
  for (const route of routes) {
    const page = read(routeFile(route))
    assert.equal(page.match(/<h1\b/g)?.length, 1, `${route} should have one h1`)
    assert(page.includes('id="contenido"'), `${route} should have a skip target`)
    for (const [, id] of page.matchAll(/href="#([^\"]+)"/g)) {
      assert(page.includes(`id="${id}"`), `${route} has a broken #${id} link`)
    }
    const activeHref = route.startsWith('/servicios/') ? '/servicios' : route
    const current = route.startsWith('/servicios/') ? 'location' : 'page'
    assert(page.includes(`href="${activeHref}" aria-current="${current}"`))
  }
})

test('Navegación sin JavaScript y sin destinos de portal publicados', () => {
  assert(html.includes('<details class="mobile-menu">'))
  assert(html.includes('<summary>Menú'))
  assert(html.includes('<nav aria-label="Navegación móvil">'))
  const wholeSite = files.filter((file) => file.endsWith('.html')).map(read).join('\n')
  assert(!/app\.webones\.dev|clientes\.webones\.dev/i.test(wholeSite))
  for (const file of ['index.html', '404.html', routeFile('/contacto')]) {
    const source = read(file)
    assert(!/theme7x|googleapis|<form\b|<iframe|src="https?:|AIza[\w-]{35}|google-analytics/i.test(source))
  }
  assert(!files.some((file) => /\.php$|\.env|\.pem$/.test(file)))
})

test('Título, canonical, noindex y datos estructurados por ruta', () => {
  for (const route of routes) {
    const page = read(routeFile(route))
    const canonical = `https://webones.dev${route === '/' ? '/' : `${route}/`}`
    assert(page.includes('lang="es-PE"'))
    assert(page.includes(`rel="canonical" href="${canonical}"`))
    assert(page.includes('name="robots" content="noindex,nofollow"'))
    assert(page.includes('<title>'))
    assert(page.includes('type="application/ld+json"'))
  }
  assert(read('robots.txt').includes('Disallow: /'))
  assert(read('sitemap.xml').includes('<loc>https://webones.dev/</loc>'))
  assert(read('404.html').includes('Esta ruta no está en el mapa.'))
})

test('Cotización informativa sin recogida de datos', () => {
  const page = read(routeFile('/contacto'))
  assert(page.includes('Recorrido de cotización'))
  assert(page.includes('Revisar'))
  assert(page.includes('Tras confirmar el canal comercial'))
  assert(!/<form\b|<input\b|<textarea\b|type="submit"/i.test(page))
})

test('Presupuestos de CSS y scripts de portada en gzip', () => {
  const bytes = (ext) => files.filter((file) => file.endsWith(ext)).reduce((n, file) => n + gzipSync(read(file)).length, 0)
  const js = bytes('.js') + gzipSync([...html.matchAll(/<script(?! type="application\/ld\+json")[^>]*>(.*?)<\/script>/gs)].map((match) => match[1]).join('\n')).length
  const css = bytes('.css') + gzipSync([...html.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map((match) => match[1]).join('\n')).length
  console.log({ js, css, htmlGzip: gzipSync(html).length })
  assert(js <= 30720 && css <= 40960)
})

test('Vista local sin publicación automática', () => {
  assert.equal(JSON.parse(readFileSync('vercel.json')).git.deploymentEnabled, false)
  assert(files.includes('icon.svg'))
})
