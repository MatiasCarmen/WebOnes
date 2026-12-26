import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

type Props = {
  images: string[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

/** Visor de imágenes a pantalla completa, con los estilos de Magnific Popup. */
export function Lightbox({ images, index, onChange, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const go = (delta: number) => onChange((index + delta + images.length) % images.length)

  // Lleva el foco al visor y lo devuelve al cerrar.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    ref.current?.focus()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      previous?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return createPortal(
    <>
      <div className="mfp-bg mfp-img-mobile mfp-ready" />
      <div
        ref={ref}
        className="mfp-wrap mfp-gallery mfp-close-btn-in mfp-auto-cursor mfp-img-mobile mfp-ready"
        role="dialog"
        aria-modal="true"
        aria-label="Visor de imágenes"
        tabIndex={-1}
        onClick={onClose}
      >
        <div className="mfp-container mfp-s-ready mfp-image-holder">
          <div className="mfp-content" onClick={(event) => event.stopPropagation()}>
            <div className="mfp-figure">
              <button type="button" className="mfp-close" aria-label="Cerrar" onClick={onClose}>
                ×
              </button>
              <figure>
                <img
                  className="mfp-img"
                  src={images[index]}
                  alt=""
                  style={{ maxHeight: '100vh' }}
                  onClick={() => go(1)}
                />
                <figcaption>
                  <div className="mfp-bottom-bar">
                    <div className="mfp-title" />
                    <div className="mfp-counter">
                      {index + 1} of {images.length}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>
          <button
            type="button"
            className="mfp-arrow mfp-arrow-left mfp-prevent-close"
            aria-label="Imagen anterior"
            onClick={(event) => {
              event.stopPropagation()
              go(-1)
            }}
          />
          <button
            type="button"
            className="mfp-arrow mfp-arrow-right mfp-prevent-close"
            aria-label="Imagen siguiente"
            onClick={(event) => {
              event.stopPropagation()
              go(1)
            }}
          />
        </div>
      </div>
    </>,
    document.body,
  )
}
