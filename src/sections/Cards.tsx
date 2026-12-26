import { Link } from 'react-router'
import { SectionHead } from '../components/SectionHead'
import { networks } from '../data/site'

type Props = { data: { title: string; title2?: string; items: { image: string; name: string; role: string }[] } }

const socialLinks = networks.map(({ icon, label, url }) => (
  <a href={url} key={icon} aria-label={label} target="_blank" rel="noreferrer">
    <i className={`fa fa-${icon}`} />
  </a>
))

/** Pasos de la página de inicio. */
export function StepCards({ data }: Props) {
  return (
    <div className="section-full p-t80 p-b50 mobile-page-padding">
      <div className="container">
        <SectionHead title={data.title} />
        <div className="section-content">
          <div className="row team-item-four justify-content-center">
            {data.items.map((item) => (
              <div className="col-lg-4 col-md-6 col-sm-6 m-b30" key={item.name}>
                <div className="our-team-2">
                  <div className="profile-image">
                    <img src={item.image} alt="" />
                    <div className="icons">{socialLinks}</div>
                  </div>
                  <div className="figcaption text-black">
                    <h4 className="m-t0">
                      <Link to="/contact">{item.name}</Link>
                    </h4>
                    <span className="m-b0">{item.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Soluciones de la página Nosotros, con los datos sobre la imagen. */
export function SolutionCards({ data }: Props) {
  return (
    <div className="section-full p-t80 p-b50 bg-gray mobile-page-padding">
      <div className="container">
        <SectionHead title={data.title} align="center" />
        <div className="section-content">
          <div className="row justify-content-center">
            {data.items.map((item) => (
              <div className="col-lg-4 col-md-6 col-sm-12 m-b30" key={item.name}>
                <div className="our-team-3">
                  <div className="our-team-info">
                    <img src={item.image} alt="" />
                    <div className="our-team-content">
                      <h4 className="sx-team-name">
                        <Link to="/services">{item.name}</Link>
                      </h4>
                      <span className="sx-team-position text-white">{item.role}</span>
                      <p>{socialLinks}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hilite-title text-left p-l50 text-uppercase">
        <strong>{data.title2}</strong>
      </div>
    </div>
  )
}
