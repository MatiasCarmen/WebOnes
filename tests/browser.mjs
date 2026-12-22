import {mkdirSync} from 'node:fs'
mkdirSync('evidencias/etapas',{recursive:true})
import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'})
const origin='http://127.0.0.1:4322'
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
 const next=page.getByRole('button',{name:'Propuesta siguiente'})
 await next.click()
 assert.equal(await page.textContent('#number'),'02')
 await page.keyboard.press('ArrowRight')
 assert.equal(await page.textContent('#number'),'03')
 assert.equal(await page.evaluate(()=>document.getAnimations().length),0)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth))
 await page.keyboard.press('ArrowLeft')
 assert.equal(await page.textContent('#number'),'02')
 await page.keyboard.press('ArrowLeft')
 assert.equal(await page.textContent('#number'),'01')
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
 results.push({width,height,copy,status:res.status(),reducedMotion:true,carousel:'01–02–03–02–01',toggle:'Space y clic'})
 await page.close()
}
const touch=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
await touch.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort())
await touch.goto(origin)
const cdp=await touch.context().newCDPSession(touch)
for(const [type,x] of [['touchStart',315],['touchMove',180],['touchMove',55],['touchEnd',0]]){
 await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:475}]:[]})
}
await touch.waitForFunction(()=>document.querySelector('#number').textContent==='02',{},{timeout:4000})
await touch.waitForTimeout(650)
await touch.screenshot({path:'evidencias/gesto-movil.png'})
await touch.close()
const withoutJs=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:false})
try {
 await withoutJs.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort())
 await withoutJs.goto(origin)
 assert.equal(await withoutJs.locator('#menu').isVisible(),false)
 assert.equal(await withoutJs.getByRole('navigation',{name:'Principal'}).isVisible(),true)
 await withoutJs.getByRole('navigation',{name:'Principal'}).locator('a[href="/#servicios"]').click()
 assert(withoutJs.url().endsWith('#servicios'))
} finally {
 await withoutJs.close()
}
assert.deepEqual(errors,[])
const data={browser:browser.version(),results,errors,swipe:'390px 01 → 02',navigationWithoutJs:true}
await writeFile('evidencias/navegador.json',JSON.stringify(data,null,2))
console.log(data)
}finally{await browser.close()}
