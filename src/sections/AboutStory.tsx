import { Link } from 'react-router'
import { about } from '../data/about'

export function AboutStory() {
  return (
    <div className="section-full mobile-page-padding p-t80 p-b80 bg-gray">
      <div className="container">
        <div className="section-content">
          <div className="row">
            <div className="col-xl-5 col-lg-5 col-md-12">
              <div
                className="home-2-about bg-bottom-left bg-no-repeat bg-cover"
                style={{ backgroundImage: `url(${about.image})` }}
              />
            </div>
            <div className="col-xl-7 col-lg-7 col-md-12">
              <div className="about-home-2">
                <h3 className="m-t0 sx-tilte">{about.title}</h3>
                <p>{about.description}</p>
                <div className="text-left">
                  <Link to="/services" className="site-button-link">
                    Ver servicios
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
