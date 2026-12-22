import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createCLS} from './cls.mjs'
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'})
const samples=[]
const profiles=[
 {name:'movil',width:390,height:844,cpu:4,latency:150,downKbps:1600,upKbps:750},
 {name:'escritorio',width:1440,height:960,cpu:1}
]
const ports=[process.env.PORT||'4322',process.env.COMPARE_PORT].filter(Boolean)
const runs=5
try {
 for (const profile of profiles) for(let run=1;run<=runs;run++){
  for(const port of run%2 ? ports : [...ports].reverse()){
   const {width,height,cpu,latency,downKbps,upKbps}=profile
   const origin='http://127.0.0.1:'+port
   const page=await browser.newPage({viewport:{width,height},isMobile:cpu>1,hasTouch:cpu>1})
   const cdp=await page.context().newCDPSession(page)
   await cdp.send('Network.enable')
   await cdp.send('Network.setCacheDisabled',{cacheDisabled:true})
   await cdp.send('Emulation.setCPUThrottlingRate',{rate:cpu})
   if(latency)await cdp.send('Network.emulateNetworkConditions',{
    offline:false,latency,downloadThroughput:downKbps*125,uploadThroughput:upKbps*125,connectionType:'cellular4g'
   })
   await page.addInitScript(()=>{
    window.stats={lcp:null,shifts:[]}
    new PerformanceObserver(list=>{for(const e of list.getEntries())window.stats.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true})
    new PerformanceObserver(list=>{for(const {startTime,value,hadRecentInput} of list.getEntries())window.stats.shifts.push({startTime,value,hadRecentInput})}).observe({type:'layout-shift',buffered:true})
   })
   assert.equal((await page.goto(origin+'/')).status(),200)
   await page.evaluate(()=>document.fonts.ready)
   await page.waitForTimeout(5500)
   const stats=await page.evaluate(()=>{
    const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
    return {...window.stats,transfer:entries.reduce((n,e)=>n+e.transferSize,0),duration:performance.now(),
      external:entries.filter(e=>new URL(e.name).origin!==location.origin).length}
   })
   assert.equal(stats.external,0)
   assert(stats.lcp>0&&stats.transfer>0&&stats.transfer<700*1024)
   const cls=stats.shifts.map(createCLS()).at(-1)??0
   samples.push({port,profile:profile.name,run,...stats,cls})
   await mkdir('evidencias',{recursive:true})
   await writeFile('evidencias/laboratorio.json',JSON.stringify({browser:browser.version(),profiles,runs,samples},null,2))
   console.log(port,profile.name,run,stats.lcp,cls)
   await page.close()
  }
 }
}finally{await browser.close()}
