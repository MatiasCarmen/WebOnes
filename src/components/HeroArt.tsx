import { PowerSymbol } from './PowerSymbol'

const lines = Array.from({ length: 38 }, (_, k) => k)

/** Dibujo de cada diapositiva de la portada. */
export function HeroArt({ art }: { art: 'power' | 'ribbon' | 'squares' }) {
  if (art === 'power') return <PowerSymbol />
  return (
    <svg className="hero-drawing" viewBox="0 0 640 600" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`light-${art}`} x1="0" x2="1" y1=".2" y2=".9">
          <stop stopColor="#2899ff" />
          <stop offset=".48" stopColor="#7ce5fe" />
          <stop offset="1" stopColor="#4de998" />
        </linearGradient>
      </defs>
      <g stroke={`url(#light-${art})`} strokeWidth="1.6">
        {lines.map((k) =>
          art === 'ribbon' ? (
            <path
              key={k}
              opacity={0.38 + k / 100}
              d={`M320 300 C ${140 + k * 4} ${-38 + k * 3} ${15 + k * 2} ${230 - k * 2} 122 372 S ${240 - k * 2} ${431 + k * 3} 320 300 S ${500 - k * 3} ${68 + k * 3} 542 231 S ${545 + k * 3} ${689 - k * 3} 320 300Z`}
            />
          ) : (
            <rect
              key={k}
              x={166 + k * 1.9}
              y={146 + k * 1.9}
              width={308 - k * 3.8}
              height={308 - k * 3.8}
              rx={30 + k}
              opacity=".8"
              transform={`rotate(${k * 2.1 + 12} 320 300)`}
            />
          ),
        )}
      </g>
      {art === 'squares' && <path stroke="#ffa966" strokeWidth="8" strokeLinecap="round" d="M284 299l24 24 49-53" />}
    </svg>
  )
}
