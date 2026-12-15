import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const lock=JSON.parse(readFileSync('package-lock.json'))
const items=Object.entries(lock.packages).filter(([path])=>path).map(([path,p])=>{
 assert(p.license&&p.integrity&&p.resolved.startsWith('https://registry.npmjs.org/'),path)
 return [path,p.version,p.license,p.optional?'opcional':'normal',p.integrity].join('\t')
})
writeFileSync('docs/licencias.tsv',['Ruta\tVersión\tLicencia declarada\tTipo\tIntegridad',...items].join('\n')+'\n')
console.log(items.length,'entradas con licencia e integridad')
