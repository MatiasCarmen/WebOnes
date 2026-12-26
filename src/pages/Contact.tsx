import type { ReactNode } from 'react'
import { openMail } from '../components/openMail'
import { PageBanner } from '../components/PageBanner'
import { SectionHead } from '../components/SectionHead'
import { banner } from '../data/contact'
import { networks, site } from '../data/site'

function InfoItem({ icon, title, last, children }: { icon: string; title: string; last?: boolean; children: ReactNode }) {
  return (
    <div className={`sx-icon-box-wraper left ${last ? '' : 'p-b30'}`}>
      <div className="icon-xs">
        <i className={`fa ${icon}`} />
      </div>
      <div className="icon-content">
        <h5 className="m-t0">{title}</h5>
        <p>{children}</p>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <>
      <PageBanner banner={banner} />
      <div className="section-full p-tb80 inner-page-padding">
        <div className="container">
          <div className="section-content">
            <div className="row">
              <div className="col-lg-8 col-md-12 col-sm-12">
                <form
                  className="contact-form cons-contact-form bg-gray p-a30"
                  onSubmit={(event) => openMail(event, 'Contacto desde la web')}
                >
                  <div className="contact-one">
                    <SectionHead title="Escríbenos" />
                    <div className="form-group">
                      <input name="name" type="text" required className="form-control" placeholder="Nombre" aria-label="Nombre" />
                    </div>
                    <div className="form-group">
                      <input name="email" type="email" required className="form-control" placeholder="Correo" aria-label="Correo" />
                    </div>
                    <div className="form-group">
                      <textarea name="message" rows={4} required className="form-control" placeholder="Proceso que quieres mejorar, quién lo usa y para cuándo" aria-label="Mensaje" />
                    </div>
                    <div className="text-right">
                      <button type="submit" className="site-button btn-half">
                        <span> Enviar</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
              <div className="col-lg-4 col-md-12 col-sm-12">
                <div
                  className="contact-info block-shadow bg-white bg-center p-a40"
                  style={{ backgroundImage: 'url(/assets/images/background/bg-map.png)' }}
                >
                  <div>
                    <SectionHead title="Datos" />
                    <InfoItem icon="fa-linkedin" title="LinkedIn">
                      <a href={networks[0].url} target="_blank" rel="noreferrer">
                        Web-OnesCorp S.A.C
                      </a>
                    </InfoItem>
                    <InfoItem icon="fa-envelope" title="Correo">
                      {site.email}
                    </InfoItem>
                    <InfoItem icon="fa-map-marker" title="Ubicación" last>
                      {site.location}
                    </InfoItem>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="gmap-outline">
        <iframe
          title="Mapa"
          className="contact-map"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.map.query)}&z=${site.map.zoom}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  )
}
