import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation, site } from '../data/site'
import { ContactPanel } from './ContactPanel'

export function Header() {
  const { pathname } = useLocation()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)
  const [filled, setFilled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const closeContact = useCallback(() => setContactOpen(false), [])

  // El menú se queda fijo arriba al pasar la barra superior.
  useEffect(() => {
    const update = () => {
      const wrapper = wrapperRef.current
      const bar = barRef.current
      if (!wrapper || !bar) return
      const isStuck = wrapper.getBoundingClientRect().top < 0
      // Reserva el hueco para que el contenido no salte.
      if (!bar.classList.contains('is-fixed')) wrapper.style.minHeight = isStuck ? `${bar.offsetHeight}px` : ''
      if (!isStuck) wrapper.style.minHeight = ''
      setStuck(isStuck)
      setFilled(window.scrollY >= 100)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const barClass = `sticky-header main-bar-wraper navbar-expand-lg ${stuck ? 'is-fixed' : ''} ${stuck && filled ? 'color-fill' : ''}`

  return (
    <header className={`site-header header-style-1 nav-wide mobile-sider-drawer-menu ${menuOpen ? 'active' : ''}`}>
      <div className="top-bar bg-gray">
        <div className="container">
          <div className="d-flex justify-content-end">
            <ul className="list-unstyled e-p-bx">
              <li>
                <span>Mail us:</span> {site.email}
              </li>
              <li>
                <span>Call us:</span>
                {site.header.phone}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div ref={wrapperRef}>
        <div ref={barRef} className={barClass}>
          <div className="main-bar header-left-gray-block bg-white">
            <div className="container clearfix">
              <div className="logo-header">
                <div className="logo-header-inner logo-header-one">
                  <Link to="/">
                    <img src="/assets/images/webones-logo-horizontal.svg" width="602" height="150" alt={site.name} />
                  </Link>
                </div>
              </div>
              <button
                id="mobile-side-drawer"
                type="button"
                className={`navbar-toggler ${menuOpen ? '' : 'collapsed'}`}
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <span className="sr-only">Toggle navigation</span>
                <span className="icon-bar icon-bar-first" />
                <span className="icon-bar icon-bar-two" />
                <span className="icon-bar icon-bar-three" />
              </button>
              <div className="extra-nav">
                <div className="extra-cell">
                  <div className="contact-slide-show">
                    <a
                      href="/contact"
                      role="button"
                      className="get-in-touch-btn from-top"
                      onClick={(event) => {
                        event.preventDefault()
                        setMenuOpen(false)
                        setContactOpen(true)
                      }}
                    >
                      Get in touch
                    </a>
                  </div>
                </div>
              </div>
              <nav
                id="main-navigation"
                aria-label="Main"
                className="header-nav nav-dark navbar-collapse collapse justify-content-start"
              >
                <ul className="nav navbar-nav">
                  {navigation.map((item) => {
                    const active = pathname === item.to
                    return (
                      <li key={item.to} className={active ? 'active' : ''}>
                        <Link to={item.to} aria-current={active ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                          {item.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
              <ContactPanel open={contactOpen} onClose={closeContact} />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
