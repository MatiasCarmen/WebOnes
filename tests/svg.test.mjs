import test from 'node:test'
import assert from 'node:assert/strict'
import { optimize } from 'svgo'

test('El optimizador conserva el estilo SVG seleccionado por clase y atributo', () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
    <style>g > .mark[data-state="on"] { fill: #123456 }</style>
    <g><path class="mark" data-state="on" d="M0 0h8v8H0Z"/></g>
  </svg>`
  const { data } = optimize(svg, { multipass: true })
  assert.match(data, /fill(?:="|:)#123456"/)
  assert.match(data, /viewBox="0 0 16 16"/)
  assert.doesNotMatch(data, /<style/)
})
