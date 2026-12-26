/** Símbolo de WebOnes hecho con filamentos de luz (dibujo de la versión Astro). */
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function filament(right: boolean, i: number) {
  const phase = (i * Math.PI) / 23
  const side = right ? 1 : -1
  const points = range(18).map((j) => {
    const t = j / 17
    const angle = ((-66 + 154 * t) * Math.PI) / 180
    const z = phase + t * 5.1
    const radius = 159 + 25 * Math.sin(z) + 6 * Math.cos(phase * 3 + t * 9)
    return [
      Math.round(320 + side * radius * Math.cos(angle)),
      Math.round(308 + radius * Math.sin(angle) + 10 * Math.cos(z)),
    ]
  })
  const middle = (j: number) => points[j].map((value, k) => (value + points[j + 1][k]) / 2).join(' ')
  const curves = range(16).map((k) => `${points[k + 1].join(' ')} ${middle(k + 1)}`)
  return `M${points[0].join(' ')} Q${curves.join(' ')} T${points[17].join(' ')}`
}

const FILAMENTS = 36
const coils = [false, true].map((right) => ({
  side: right ? 'right' : 'left',
  base: right ? 'M384 163A159 159 0 0 1 324 467' : 'M256 163A159 159 0 0 0 316 467',
  paths: range(FILAMENTS).map((i) => filament(right, i)),
}))

let seed = 218
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const particles = range(140).map((i) => {
  const angle = random() * 6.28
  const radius = 190 + random() * random() * 250
  return {
    cx: Math.round(320 + radius * Math.cos(angle)),
    cy: Math.round(301 + radius * Math.sin(angle) * 0.89),
    r: i % 19 === 0 ? 2 : 0.4 + random() * 0.6,
    opacity: 0.18 + 0.8 * random(),
    fill: i % 5 === 0 ? '#ffc580' : i % 3 ? '#6ad8ff' : '#76ffc1',
  }
})
const pixels = [
  [151, 99],
  [131, 119],
  [171, 119],
  [151, 139],
]
const sparks = [
  [184, 253, 20],
  [375, 449, 22],
  [469, 300, 15],
  [304, 105, 12],
  [277, 478, 13],
  [84, 352, 9],
  [556, 291, 11],
]

/** Aparece apagado y se enciende solo; la secuencia está en animations.css (.power-*). */
export function PowerSymbol() {
  return (
    <svg className="power" viewBox="0 0 640 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="power-left" x1="0" y1="0" x2=".68" y2="1">
          <stop stopColor="#a6faff" />
          <stop offset=".28" stopColor="#36bfff" />
          <stop offset=".64" stopColor="#177eff" />
          <stop offset="1" stopColor="#62defc" />
        </linearGradient>
        <linearGradient id="power-right" x1=".78" y1="0" x2=".1" y2="1">
          <stop stopColor="#c3ffd9" />
          <stop offset=".34" stopColor="#54ed9f" />
          <stop offset=".72" stopColor="#00c8a4" />
          <stop offset="1" stopColor="#57edfd" />
        </linearGradient>
        <linearGradient id="power-wire">
          <stop stopColor="#0863e1" stopOpacity="0" />
          <stop offset=".34" stopColor="#258eff" />
          <stop offset=".6" stopColor="#19bfa3" />
          <stop offset="1" stopColor="#1acf99" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="power-pin">
          <stop stopColor="#0e6bd2" />
          <stop offset=".25" stopColor="#85e6ff" />
          <stop offset=".44" stopColor="#229afb" />
          <stop offset=".85" stopColor="#035dcc" />
          <stop offset="1" stopColor="#77dcff" />
        </linearGradient>
        <radialGradient id="power-spark">
          <stop stopColor="#fff" />
          <stop offset=".12" stopColor="#acfeff" />
          <stop offset=".32" stopColor="#33bcff" stopOpacity=".55" />
          <stop offset="1" stopColor="#1888ef" stopOpacity="0" />
        </radialGradient>
        <filter id="power-bloom" x="-80%" width="260%" y="-80%" height="260%">
          <feGaussianBlur stdDeviation="17" />
        </filter>
      </defs>

      <g className="power-currents" stroke="url(#power-wire)" strokeWidth=".8">
        {range(29).map((i) => (
          <path
            key={i}
            opacity={0.11 + (i % 6) * 0.047}
            d={`M-440 ${500 - i * 4} C-140 ${565 - i * 8} -30 ${110 + i * 10} 174 ${330 + i * 2} S500 ${530 - i * 10} 625 ${312 - i * 3} S810 ${130 + i * 8} 915 150`}
          />
        ))}
      </g>
      <g className="power-particles">
        {particles.map((particle, i) => (
          <circle key={i} {...particle} />
        ))}
      </g>

      {/* Apagado: la silueta en gris */}
      <g className="power-off" stroke="#8e98ad">
        {coils.map(({ side, paths }) => paths.map((d, i) => i % 2 === 0 && <path key={side + i} d={d} strokeWidth="1.2" />))}
      </g>

      {/* Encendido: cada filamento se dibuja de arriba abajo */}
      <g className="power-aura" filter="url(#power-bloom)" strokeWidth="45">
        <path d="M256 163A159 159 0 0 0 316 467M320 111v161" stroke="#168dff" />
        <path d="M384 163A159 159 0 0 1 324 467" stroke="#1ee9ab" />
      </g>
      {coils.map(({ side, base, paths }) => (
        <g key={side} className={`power-coil power-coil-${side}`} stroke={`url(#power-${side})`}>
          <path className="power-glow" d={base} strokeWidth="46" />
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              className="power-filament"
              pathLength="1"
              strokeWidth={i % 6 ? 1.2 : 2.2}
              opacity={i % 6 ? 0.65 : 0.94}
              style={{ animationDelay: `calc(var(--power-start) + ${i * 14}ms)` }}
            />
          ))}
          <path className="power-pulse" d={paths[4]} stroke="#fff" strokeWidth="2" pathLength="100" strokeDasharray="9 91" />
        </g>
      ))}

      <g className="power-pin">
        <rect x="295" y="83" width="50" height="193" rx="25" fill="#20293b" stroke="#8e98ad" strokeWidth="2" />
        <g className="power-pin-on">
          <rect x="295" y="83" width="50" height="193" rx="25" fill="url(#power-pin)" stroke="#94eaff" strokeWidth="2" />
          {range(13).map((i) => (
            <path key={i} d={`M${298 + i * 3.6} 108v141`} stroke="#acf2ff" opacity=".48" strokeWidth=".9" />
          ))}
          <path d="M305 243V110q1-15 16-17" stroke="#e3fcff" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {pixels.map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="17" height="17" fill="#20293b" stroke="#8e98ad" />
          <rect
            className="power-pixel"
            x={x}
            y={y}
            width="17"
            height="17"
            fill="#ff9043"
            stroke="#ffc18c"
            style={{ animationDelay: `calc(var(--power-start) + ${700 + i * 90}ms)` }}
          />
        </g>
      ))}
      <g className="power-sparks">
        {sparks.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} fill="url(#power-spark)" />
        ))}
      </g>
    </svg>
  )
}
