import {mkdirSync} from 'node:fs'
mkdirSync('evidencias/etapas',{recursive:true})
// Captura del sitio local con Chrome DevTools Protocol. Sin codificadores externos.
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_PATH||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome'})
try{
 const url='http://127.0.0.1:4322'
 const page=await browser.newPage({viewport:{width:1280,height:840},reducedMotion:'no-preference'})
 await page.route('**/*',r=>new URL(r.request().url()).origin===url?r.continue():r.abort())
 await page.goto(url)
 await page.evaluate(()=>document.fonts.ready)
 const cdp=await page.context().newCDPSession(page)
 const frames=[]
 cdp.on('Page.screencastFrame',({data,sessionId,metadata})=>{
   frames.push({data,t:metadata.timestamp})
   void cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{})
 })
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:87,maxWidth:1280,maxHeight:840,everyNthFrame:1})
 const wait=ms=>page.waitForTimeout(ms)
 await wait(850)
 await page.mouse.move(1050,365,{steps:9})
 await page.click('.power')
 await wait(870)
 await page.click('.power')
 await wait(1550)
 for(let i=0;i<3;i++){
  await page.click('.arrows button:last-child')
  await wait(1380)
 }
 await page.click('.secondary')
 await wait(1350)
 await page.hover('article:nth-child(2)')
 await wait(580)
 await page.locator('article summary').nth(1).click()
 await wait(950)
 await page.click('nav a[href="/#soluciones"]')
 await wait(1000)
 await page.locator('.flows summary').nth(1).click()
 await wait(1050)
 await cdp.send('Page.stopScreencast')
 assert(frames.length>10)
 const encoder=await browser.newPage()
 const data=await encoder.evaluate(async frames=>{
  const canvas=document.createElement('canvas')
  canvas.width=1280;canvas.height=840
  const ctx=canvas.getContext('2d')
  const stream=canvas.captureStream(30)
  const rec=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:3500000})
  const chunks=[]
  rec.ondataavailable=e=>chunks.push(e.data)
  const done=new Promise(resolve=>rec.onstop=resolve)
  rec.start()
  const start=performance.now()
  for(const frame of frames){
   const image=new Image()
   image.src='data:image/jpeg;base64,'+frame.data
   await image.decode()
   const ms=(frame.t-frames[0].t)*1000+start-performance.now()
   if(ms>2)await new Promise(r=>setTimeout(r,ms))
   ctx.drawImage(image,0,0,1280,840)
  }
  await new Promise(r=>setTimeout(r,550))
  rec.stop();await done
  const blob=new Blob(chunks,{type:'video/webm'})
  const video=document.createElement('video')
  video.src=URL.createObjectURL(blob)
  await new Promise((ok,fail)=>{video.onloadeddata=ok;video.onerror=fail})
  if(video.videoWidth!==1280)throw Error('Dimensiones inesperadas')
  return await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob)})
 },frames)
 await writeFile('evidencias/Visual-Evolution.webm',Buffer.from(data.split(',')[1],'base64'))
 console.log({frames:frames.length,seconds:frames.at(-1).t-frames[0].t})
}finally{await browser.close()}
