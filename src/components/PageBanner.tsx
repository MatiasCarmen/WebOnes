import { useEffect, useRef } from 'react'
import { Link } from 'react-router'

export type Banner = { image: string; title: string; description: string; page: string }

/** Cabecera de las páginas internas, con fondo parallax. */
export function PageBanner({ banner }: { banner: Banner }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = () => {
      if (ref.current) ref.current.style.backgroundPosition = `50% ${-(window.scrollY + 100) / 2}px`
    }
    move()
    window.addEventListener('scroll', move, { passive: true })
    return () => window.removeEventListener('scroll', move)
  }, [])

  return (
    <div
      ref={ref}
      className="sx-bnr-inr overlay-wraper bg-parallax bg-top-center"
      style={{ backgroundImage: `url(${banner.image})` }}
    >
      <div className="overlay-main bg-black opacity-03" />
      <div className="container">
        <div className="sx-bnr-inr-entry">
          <div className="banner-title-outer">
            <div className="banner-title-name">
              <h2 className="m-tb0">{banner.title}</h2>
              <p>{banner.description}</p>
            </div>
          </div>
          <div>
            <ul className="sx-breadcrumb breadcrumb-style-2">
              <li>
                <Link to="/">Inicio</Link>
              </li>
              <li>{banner.page}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
