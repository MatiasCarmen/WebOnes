// Imagen social derivada de la portada local, sin navegación a terceros.
import {mkdirSync} from 'node:fs'
mkdirSync('evidencias',{recursive:true})
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'})
try{
 const page=await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'})
 await page.route('**/*',r=>new URL(r.request().url()).origin==='http://127.0.0.1:4322'?r.continue():r.abort())
 await page.goto('http://127.0.0.1:4322/')
 await page.addStyleTag({content:'.sliderbar,.switch-line,header,footer,.actions,.lead,.label,main>section:not(.hero){display:none!important}.split{height:630px;padding:0}.intro .logo{width:225px;margin-bottom:42px}'})
 await page.evaluate(async()=>{document.querySelector('.intro').prepend(document.querySelector('.logo'));await document.fonts.ready})
 await page.screenshot({path:'evidencias/social.png'})
}finally{await browser.close()}
