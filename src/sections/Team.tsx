import { Link } from 'react-router'
import { SectionHead } from '../components/SectionHead'

type Props = { data: { title: string; team: { image: string; name: string; role: string }[] } }

const networks = [
  ['facebook', 'https://www.facebook.com'],
  ['twitter', 'https://twitter.com'],
  ['instagram', 'https://www.instagram.com'],
  ['linkedin', 'https://in.linkedin.com'],
]

const socialLinks = networks.map(([name, url]) => (
  <a href={url} key={name} aria-label={name}>
    <i className={`fa fa-${name}`} />
  </a>
))

/** Equipo de la página de inicio: cuatro columnas. */
export function TeamGrid({ data }: Props) {
  return (
    <div className="section-full p-t80 p-b50 mobile-page-padding">
      <div className="container">
        <SectionHead title={data.title} />
        <div className="section-content">
          <div className="row team-item-four">
            {data.team.map((member) => (
              <div className="col-lg-3 col-md-6 col-sm-6 m-b30" key={member.name}>
                <div className="our-team-2">
                  <div className="profile-image">
                    <img src={member.image} alt="" />
                    <div className="icons">{socialLinks}</div>
                  </div>
                  <div className="figcaption text-black">
                    <h4 className="m-t0">
                      <Link to="/about">{member.name}</Link>
                    </h4>
                    <span className="m-b0">{member.role}</span>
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

/** Equipo de la página Nosotros: tres columnas con datos sobre la foto. */
export function Experts({ data }: Props) {
  return (
    <div className="section-full p-t80 p-b50 bg-gray mobile-page-padding">
      <div className="container">
        <SectionHead title={data.title} align="center" />
        <div className="section-content">
          <div className="row justify-content-center">
            {data.team.map((member) => (
              <div className="col-lg-4 col-md-6 col-sm-12 m-b30" key={member.name}>
                <div className="our-team-3">
                  <div className="our-team-info">
                    <img src={member.image} alt="" />
                    <div className="our-team-content">
                      <h4 className="sx-team-name">
                        <Link to="/about">{member.name}</Link>
                      </h4>
                      <span className="sx-team-position text-white">{member.role}</span>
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
        <strong>Experts</strong>
      </div>
    </div>
  )
}
