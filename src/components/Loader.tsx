import { useEffect, useState } from 'react'

/** Pantalla de carga inicial: se muestra un momento y se desvanece. */
export function Loader() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible')

  useEffect(() => {
    const fade = setTimeout(() => setPhase('fading'), 500)
    const done = setTimeout(() => setPhase('done'), 1500)
    return () => {
      clearTimeout(fade)
      clearTimeout(done)
    }
  }, [])

  if (phase === 'done') return null
  return (
    <div className={`loading-area ${phase === 'fading' ? 'is-fading' : ''}`} aria-hidden="true">
      <div className="loading-box" />
      <div className="loading-pic">
        <div className="cssload-spinner">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className={`cssload-cube cssload-cube${i}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
