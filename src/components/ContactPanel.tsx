import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { site } from '../data/site'
import { openMail } from './openMail'

const mapBackground = { backgroundImage: 'url(/assets/images/background/bg-map.png)' }

const networks = [
  ['facebook', 'https://www.facebook.com'],
  ['google', 'https://www.google.com'],
  ['instagram', 'https://www.instagram.com'],
  ['tumblr', 'https://www.tumblr.com'],
  ['twitter', 'https://twitter.com'],
  ['youtube', 'https://www.youtube.com'],
]

function InfoItem({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <div className="sx-icon-box-wraper left p-b30">
      <div className="icon-xs inline-icon m-b20 scale-in-center">
        <i className={`fa ${icon}`} />
      </div>
      <div className="icon-content">
        <h6 className="m-t0">{title}</h6>
        <p>{children}</p>
      </div>
    </div>
  )
}

/** Campo con etiqueta que sube y línea que se dibuja al enfocar. */
function FloatingField({ label, name, type = 'text' }: { label: string; name: string; type?: string }) {
  const id = `contact-panel-${name}`
  const [focused, setFocused] = useState(false)
  const [filled, setFilled] = useState(false)
  const props = {
    id,
    name,
    required: true,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (event: { target: { value: string } }) => setFilled(event.target.value !== ''),
  }
  return (
    <div className={`input input-animate ${focused || filled ? 'is-raised' : ''} ${focused ? 'is-focused' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {type === 'textarea' ? <textarea {...props} /> : <input type={type} {...props} />}
      <span className="spin" />
    </div>
  )
}

export function ContactPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={`contact-slide-hide ${open ? 'is-open' : ''}`} style={mapBackground} inert={!open}>
      <div className="contact-nav">
        <button ref={closeRef} type="button" className="contact_close" aria-label="Close" onClick={onClose}>
          &times;
        </button>
        <div className="contact-nav-form">
          <div className="row">
            <div className="col-xl-6 col-lg-6 col-md-12">
              <div className="contact-nav-info">
                <InfoItem icon="fa-phone" title="Phone number">
                  {site.header.phone}
                </InfoItem>
                <InfoItem icon="fa-envelope" title="Email address">
                  {site.email}
                </InfoItem>
                <InfoItem icon="fa-map-marker" title="Address info">
                  {site.header.address}
                </InfoItem>
                <div className="full-social-bg">
                  <ul>
                    {networks.map(([name, url]) => (
                      <li key={name}>
                        <a href={url} className={name} aria-label={name}>
                          <i className={`fa fa-${name}`} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6 col-md-12">
              <div className="contact-nav-field shadow-lg p-a30 bg-white" style={mapBackground}>
                <form className="form-transparent" onSubmit={(event) => openMail(event, 'Contact from the website')}>
                  <FloatingField label="Name" name="name" />
                  <FloatingField label="Email" name="email" type="email" />
                  <FloatingField label="Phone" name="phone" type="tel" />
                  <FloatingField label="Textarea" name="message" type="textarea" />
                  <div className="text-left p-t10">
                    <button type="submit" className="site-button-secondry btn-half">
                      <span> Submit Now</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
