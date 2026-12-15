import {mkdirSync} from 'node:fs'
mkdirSync('evidencias/etapas',{recursive:true})
import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'})
const origin='http://127.0.0.1:4321'
const results=[],errors=[]
try{
for(const [width,height] of [[1440,960],[390,844],[320,640],[375,812],[768,1024],[1024,768],[1280,800]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>{if(new URL(r.request().url()).origin===origin)return r.continue();errors.push('Petición externa bloqueada');return r.abort()})
 assert.equal((await page.goto(origin)).status(),200)
 await page.evaluate(()=>document.fonts.ready)
 assert(await page.evaluate(()=>document.fonts.check('600 18px Montserrat')))
 assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth))
 assert.equal(await page.locator('.portal').getAttribute('href'),'https://app.webones.dev/login')
 if(width===1440||width===390){
 const name=width===1440?'escritorio':'movil'
 await page.screenshot({path:'evidencias/'+name+'.png'})
 await page.screenshot({path:'evidencias/'+name+'-completa.png',fullPage:true})
 }
 const power=page.locator('.power')
 assert.equal(await power.getAttribute('aria-pressed'),'true')
 await power.focus()
 await page.keyboard.press('Space')
 assert.equal(await power.getAttribute('aria-pressed'),'false')
 if(width===390)await page.screenshot({path:'evidencias/apagado.png'})
 await power.click()
 assert.equal(await power.getAttribute('aria-pressed'),'true')
 if(width<=940){
 await page.click('#menu');await page.keyboard.press('Escape');assert.equal(await page.getAttribute('#menu','aria-expanded'),'false')
 await page.click('#menu')
 }
 await page.click('nav a[href="/#soluciones"]')
 assert(page.url().endsWith('#soluciones'))
 await page.locator('.flows summary').nth(1).click()
 assert.equal(await page.locator('.flows details[open]').count(),1)
 await page.locator('article summary').first().click()
 assert(await page.locator('article details p').first().isVisible())
 await page.click('#copy')
 await page.waitForFunction(()=>document.querySelector('[role=status]').textContent.length>0)
 const copy=await page.textContent('[role=status]')
 const res=await page.goto(origin+'/ruta-inexistente/')
 assert.equal(res.status(),404)
 assert.equal(await page.textContent('h1'),'Página no encontrada')
 await page.getByRole('link',{name:'Volver al inicio',exact:true}).first().click()
 assert.equal(page.url(),origin+'/')
 results.push({width,height,copy,status:res.status()})
 await page.close()
}
assert.deepEqual(errors,[])
const data={browser:browser.version(),results,errors}
await writeFile('evidencias/navegador.json',JSON.stringify(data,null,2))
console.log(data)
}finally{await browser.close()}
