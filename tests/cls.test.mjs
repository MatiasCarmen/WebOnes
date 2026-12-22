import test from 'node:test'
import assert from 'node:assert/strict'
import {createCLS} from './cls.mjs'
const score = (...entries) => entries.map(([startTime,value=1,hadRecentInput=false]) =>
  ({startTime,value,hadRecentInput})).map(createCLS()).at(-1)
test('999 ms conserva la sesión',()=>assert.equal(score([0],[999]),2))
test('1000 ms inicia otra ventana',()=>assert.equal(score([0],[1000]),1))
test('el máximo anterior se conserva',()=>assert.equal(score([0,2],[500,3],[2600,4]),5))
test('el máximo posterior prevalece',()=>assert.equal(score([20],[1400,2],[1600,2]),4))
test('la interacción reciente no suma ni une ventanas',()=>assert.equal(score([10],[710,9,true],[1400]),1))
test('el límite de cinco segundos es exclusivo',()=>{
 const a=[[0],[850],[1700],[2550],[3400],[4250]]
 assert.equal(score(...a,[4999]),7)
 assert.equal(score(...a,[5000]),6)
})
