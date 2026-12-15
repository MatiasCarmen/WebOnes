import {mkdirSync} from 'node:fs'
mkdirSync('evidencias/etapas',{recursive:true})
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'})
const samples=[]
try{
 for(const [width,height] of [[390,844],[1440,960]])for(let run=1;run<=5;run++){
 const page=await browser.newPage({viewport:{width,height}})
 await page.route('**/*',r=>new URL(r.request().url()).origin===('http://127.0.0.1:'+(process.env.PORT||'4322'))?r.continue():r.abort())
 await page.addInitScript(()=>{
 window.stats={lcp:0,cls:0}
 new PerformanceObserver(list=>{for(const e of list.getEntries())window.stats.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})
 new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.stats.cls+=e.value}).observe({type:'layout-shift',buffered:true})
 })
 await page.goto('http://127.0.0.1:'+(process.env.PORT||'4322')+'/',{waitUntil:'networkidle'})
 await page.evaluate(()=>document.fonts.ready)
 await page.waitForTimeout(1200)
 const stats=await page.evaluate(()=>({...window.stats,transfer:[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')].reduce((n,r)=>n+r.transferSize,0)}))
 assert(stats.lcp>0&&stats.transfer>0&&stats.transfer<700*1024)
 samples.push({width,height,run,...stats})
 await page.close()
 }
 await writeFile('evidencias/laboratorio.json',JSON.stringify({browser:browser.version(),samples},null,2))
 console.log(samples)
}finally{await browser.close()}
