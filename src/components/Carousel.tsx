import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { KeyboardEvent, MouseEvent, PointerEvent, ReactNode } from 'react'

const SPEED = 250
const DRAG_THRESHOLD = 30

type Props = {
  items: ReactNode[]
  /** Elementos visibles según el ancho mínimo de la ventana: { 0: 1, 991: 2 } */
  visible?: Record<number, number>
  gap?: number
  loop?: boolean
  /** Milisegundos entre avances automáticos. Sin valor, no avanza solo. */
  autoplay?: number
  nav?: boolean
  dots?: boolean
  navText?: [ReactNode, ReactNode]
  className?: string
}

const arrows: [ReactNode, ReactNode] = [
  <i key="prev" className="fa fa-angle-left" />,
  <i key="next" className="fa fa-angle-right" />,
]
const mod = (n: number, m: number) => ((n % m) + m) % m

function subscribeResize(onChange: () => void) {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

/**
 * Carrusel sin dependencias. Genera las mismas clases que Owl Carousel
 * para aprovechar los estilos de la plantilla.
 */
export function Carousel({
  items,
  visible = { 0: 1 },
  gap = 0,
  loop = false,
  autoplay,
  nav = false,
  dots = false,
  navText = arrows,
  className = '',
}: Props) {
  const count = items.length
  const windowWidth = useSyncExternalStore(subscribeResize, () => window.innerWidth)
  const breakpoint = Math.max(...Object.keys(visible).map(Number).filter((min) => min <= windowWidth))
  const perView = visible[breakpoint]

  const outerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [{ position, animate }, setState] = useState({ position: 0, animate: false })
  const [dragOffset, setDragOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ id: -1, startX: 0, moved: false })

  // Copias a cada lado para que el bucle no muestre huecos.
  const clones = loop ? Math.max(perView * 2, 4, Math.ceil(count / 2) * 2) / 2 : 0
  const last = Math.max(0, count - perView)
  const step = (width + gap) / perView
  const itemWidth = Math.max(0, step - gap)

  useLayoutEffect(() => {
    const element = outerRef.current
    if (!element) return
    const measure = () => setWidth(element.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const move = (delta: number) =>
    setState((state) => {
      const target = state.position + delta
      const bounded = loop
        ? Math.min(Math.max(target, -clones), count + clones - perView)
        : Math.min(Math.max(target, 0), last)
      return { position: bounded, animate: true }
    })

  // Al llegar a una copia, salta al original sin que se note.
  useEffect(() => {
    if (!loop || (position >= 0 && position < count)) return
    const timer = setTimeout(
      () => setState((state) => ({ position: mod(state.position, count), animate: false })),
      SPEED + 20,
    )
    return () => clearTimeout(timer)
  }, [loop, position, count])

  useEffect(() => {
    if (!autoplay || dragging) return
    const timer = setTimeout(
      () => setState((state) => ({ position: mod(state.position, count) + 1, animate: true })),
      autoplay,
    )
    return () => clearTimeout(timer)
  }, [autoplay, dragging, position, count])

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return
    drag.current = { id: event.pointerId, startX: event.clientX, moved: false }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current.id !== event.pointerId) return
    const distance = event.clientX - drag.current.startX
    if (!drag.current.moved) {
      if (Math.abs(distance) < 5) return
      drag.current.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
    }
    setDragOffset(distance)
  }
  const onPointerEnd = (event: PointerEvent) => {
    if (drag.current.id !== event.pointerId) return
    drag.current.id = -1
    if (!drag.current.moved) return
    const distance = event.type === 'pointercancel' ? 0 : event.clientX - drag.current.startX
    const steps = Math.abs(distance) > DRAG_THRESHOLD ? Math.max(1, Math.round(Math.abs(distance) / step)) : 0
    move(-Math.sign(distance) * steps)
    setDragOffset(0)
    setDragging(false)
  }
  // Arrastrar no debe abrir el enlace que hay debajo.
  const onClickCapture = (event: MouseEvent) => {
    if (!drag.current.moved) return
    drag.current.moved = false
    event.preventDefault()
    event.stopPropagation()
  }

  const button = (name: string, label: string, delta: number, content: ReactNode, disabled: boolean) => (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled}
      className={`${name} ${disabled ? 'disabled' : ''}`}
      onClick={() => move(delta)}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        move(delta)
      }}
    >
      {content}
    </div>
  )

  const first = position + clones
  const total = count + clones * 2

  return (
    <div className={`owl-carousel owl-loaded owl-drag ${dragging ? 'owl-grab' : ''} ${className}`}>
      <div className="owl-stage-outer" ref={outerRef}>
        <div
          className="owl-stage"
          style={{
            width: total * step,
            transform: `translate3d(${-first * step + dragOffset}px, 0, 0)`,
            transition: animate && !dragging ? `transform ${SPEED}ms ease` : 'none',
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
        >
          {Array.from({ length: total }, (_, i) => {
            const active = i >= first && i < first + perView
            const cloned = i < clones || i >= clones + count
            return (
              <div
                key={i}
                className={`owl-item ${active ? 'active' : ''} ${cloned ? 'cloned' : ''}`}
                style={{ width: itemWidth, marginRight: gap }}
                inert={!active}
              >
                {items[mod(i - clones, count)]}
              </div>
            )
          })}
        </div>
      </div>
      <div className={`owl-nav ${nav && count > perView ? '' : 'disabled'}`}>
        {button('owl-prev', 'Previous', -1, navText[0], !loop && position <= 0)}
        {button('owl-next', 'Next', 1, navText[1], !loop && position >= last)}
      </div>
      <div className={`owl-dots ${dots ? '' : 'disabled'}`}>
        {items.map((_, i) => (
          <div
            key={i}
            className={`owl-dot ${i === mod(position, count) ? 'active' : ''}`}
            onClick={() => setState({ position: i, animate: true })}
          >
            <span />
          </div>
        ))}
      </div>
    </div>
  )
}
