import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { Link } from 'react-router'
import { HeroArt } from '../components/HeroArt'
import { slides } from '../data/hero'
import { networks } from '../data/site'

/** Lienzo en el que está diseñado el texto; luego se escala al tamaño real. */
function canvasFor(windowWidth: number) {
  if (windowWidth > 1024) return { width: 1270, height: 729 }
  if (windowWidth > 778) return { width: 1024, height: 600 }
  if (windowWidth > 480) return { width: 778, height: 600 }
  return { width: 480, height: 480 }
}

function Slide({ index, leaving }: { index: number; leaving: boolean }) {
  const slide = slides[index]
  return (
    <div className={`hero-slide ${leaving ? 'is-leaving' : ''}`} inert={leaving}>
      <div className="hero-shade" />
      <div className="hero-border-left" />
      <div className="hero-border-bottom" />
      <div className="hero-canvas">
        <div className="hero-art">
          <HeroArt art={slide.art} />
        </div>
        <div className="hero-layer hero-tag">
          <span className="hero-reveal hero-reveal-late">{slide.tag}</span>
        </div>
        <div className="hero-layer hero-title">
          <span className="hero-reveal">
            {slide.title[0]}
            <br />
            {slide.title[1]} <span className="hero-accent">{slide.accent}</span>
            <span className="hero-stop">.</span>
          </span>
        </div>
        <div className="hero-layer hero-text">
          <span className="hero-reveal">{slide.text}</span>
        </div>
        <div className="hero-layer hero-button">
          <div className="hero-drop">
            <Link to="/contact" className="site-button btn-half">
              <span> Hablemos</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export function HeroSlider() {
  const ref = useRef<HTMLDivElement>(null)
  const touchStart = useRef<number | null>(null)
  // `turn` identifica cada paso, para que las animaciones vuelvan a empezar.
  const [{ current, previous, turn }, setState] = useState({ current: 0, previous: -1, turn: 0 })

  const go = useCallback((delta: number) => {
    setState((state) => ({
      current: (state.current + delta + slides.length) % slides.length,
      previous: state.current,
      turn: state.turn + 1,
    }))
  }, [])

  // Ocupa la pantalla menos el encabezado y ajusta la escala del texto.
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const resize = () => {
      const header = document.querySelector<HTMLElement>('.site-header')
      element.style.setProperty('--header-height', `${header?.offsetHeight ?? 0}px`)
      const canvas = canvasFor(window.innerWidth)
      const scale = Math.min(element.clientWidth / canvas.width, element.clientHeight / canvas.height, 1)
      element.style.setProperty('--canvas-width', `${canvas.width}px`)
      element.style.setProperty('--canvas-height', `${canvas.height}px`)
      element.style.setProperty('--canvas-scale', String(scale))
      // Hueco libre por encima del texto, donde va el dibujo en móvil.
      element.style.setProperty('--art-room', `${(element.clientHeight / scale - canvas.height) / 2}px`)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    window.addEventListener('resize', resize)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  const onPointerDown = (event: PointerEvent) => {
    touchStart.current = event.pointerType === 'touch' ? event.clientX : null
  }
  const onPointerUp = (event: PointerEvent) => {
    if (touchStart.current === null) return
    const distance = event.clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(distance) > 75) go(distance < 0 ? 1 : -1)
  }

  return (
    <div
      id="rev_slider_26_1"
      ref={ref}
      className="home-rev-slider hero"
      style={{ '--canvas-scale': 1 } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {previous >= 0 && <Slide key={turn - 1} index={previous} leaving />}
      <Slide key={turn} index={current} leaving={false} />

      <div key={`timer-${turn}`} className="tp-bannertimer" onAnimationEnd={() => go(1)} />

      <button type="button" className="tp-leftarrow tparrows metis" aria-label="Propuesta anterior" onClick={() => go(-1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10.5 2 4.5 8l6 6" />
        </svg>
      </button>
      <button type="button" className="tp-rightarrow tparrows metis" aria-label="Propuesta siguiente" onClick={() => go(1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m5.5 2 6 6-6 6" />
        </svg>
      </button>

      <div className="slide-left-social">
        <ul className="clearfix">
          {networks.map(({ label, url }) => (
            <li key={label}>
              <a href={url} className="sx-title-swip" data-hover={label} target="_blank" rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
