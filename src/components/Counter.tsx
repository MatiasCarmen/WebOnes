import { useEffect, useRef, useState } from 'react'

const DURATION = 5000

/** Número que cuenta desde 0 la primera vez que entra en pantalla. */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / DURATION, 1)
        setCurrent(Math.floor(value * progress))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span className="counter" ref={ref}>
      {current}
    </span>
  )
}
