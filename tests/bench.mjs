import {mkdirSync} from 'node:fs'
mkdirSync('evidencias/etapas',{recursive:true})
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {copyFile,writeFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
const id=process.argv[2]
if(!/^[0-9][a-z-]+$/.test(id)) throw Error('Indicar etapa')
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--host','127.0.0.1','--port','4330'],{stdio:'inherit'})
try{
 for(let i=0;i<60;i++){
  if(await fetch('http://127.0.0.1:4330').then(r=>r.ok).catch(()=>false))break
  await new Promise(r=>setTimeout(r,250))
 }
 const child=spawn(process.execPath,['tests/lab.mjs'],{stdio:'inherit',env:{...process.env,PORT:'4330'}})
 if((await once(child,'exit'))[0])throw Error('Prueba incompleta')
 await copyFile('evidencias/laboratorio.json','evidencias/etapas/'+id+'.json')
 await writeFile('evidencias/etapas/'+id+'.txt',execFileSync(process.execPath,['tests/static.test.mjs']))
}finally{server.kill()}
