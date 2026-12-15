import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
const read=file=>readFileSync('dist/'+file,'utf8')
const html=read('index.html')
const files=readdirSync('dist',{recursive:true})
test('Secciones, encabezado único y destinos internos',()=>{
 assert.equal(html.match(/<h1\b/g).length,1)
 for(const id of ['inicio','servicios','soluciones','nosotros','contacto','contenido'])assert(html.includes('id="'+id+'"'))
 for(const [,id] of html.matchAll(/href="\/?#([^"]+)"/g))assert(html.includes('id="'+id+'"'))
})
test('Portal externo aislado y ausencia de formularios o recursos heredados',()=>{
 assert.equal(html.match(/href="https:\/\/app\.webones\.dev\/login"/g).length,1)
 for(const file of ['index.html','404.html']){
 const source=read(file)
 assert(!/theme7x|googleapis|<form\b|<iframe|src="https?:|AIza[\w-]{35}|google-analytics/i.test(source))
 }
 assert(!files.some(f=>/\.php$|\.env|\.pem$/.test(f)))
})
test('Metadatos, bloqueo de indexación local y recursos sociales',()=>{
 assert(html.includes('lang="es-PE"'))
 assert(html.includes('rel="canonical" href="https://webones.dev/"'))
 assert.equal(JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)/)[1])['@type'],'Organization')
 assert(html.includes('noindex,nofollow')&&read('robots.txt').includes('Disallow: /'))
 assert(read('sitemap.xml').includes('<loc>https://webones.dev/</loc>'))
 assert(read('404.html').includes('Página no encontrada'))
})
test('Presupuestos de CSS y scripts de la página inicial en gzip',()=>{
 const bytes=ext=>files.filter(f=>f.endsWith(ext)).reduce((n,f)=>n+gzipSync(read(f)).length,0)
 const js=bytes('.js')+gzipSync([...html.matchAll(/<script(?! type="application\/ld\+json")[^>]*>(.*?)<\/script>/gs)].map(m=>m[1]).join('\n')).length
 const css=bytes('.css')+gzipSync([...html.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map(m=>m[1]).join('\n')).length
 console.log({js,css,htmlGzip:gzipSync(html).length})
 assert(js<=30720&&css<=40960)
})
test('Vista local sin publicación automática',()=>{
 assert.equal(JSON.parse(readFileSync('vercel.json')).git.deploymentEnabled,false)
 assert(!html.includes('social.png'))
 assert(files.includes('icon.svg'))
})
