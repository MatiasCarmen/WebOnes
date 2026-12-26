import { Link } from 'react-router'
import { SectionHead } from '../components/SectionHead'
import { services } from '../data/home'

export function ServicesIcons() {
  return (
    <div className="section-full mobile-page-padding p-t80 p-b50 bg-gray">
      <div className="section-content">
        <div className="container">
          <SectionHead title={services.title} />
          <div className="row">
            {services.services.map((item) => (
              <div className="col-lg-4 col-md-6 col-sm-12 m-b30" key={item.serial}>
                <div className="sx-icon-box-wraper icon-count-2-outer">
                  <div className="icon-count-2 bg-white">
                    <span className="icon-count-number">{item.serial}</span>
                    <div className="icon-xl inline-icon m-b5 scale-in-center">
                      <span className="icon-cell">
                        <i className={item.icon} />
                      </span>
                    </div>
                    <div className="icon-content">
                      <h4 className="sx-tilte">{item.title}</h4>
                      <p>{item.description}</p>
                      <div className="text-left">
                        <Link to="/services" className="site-button-link">
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hilite-title text-left p-l50 text-uppercase">
        <strong>{services.title2}</strong>
      </div>
    </div>
  )
}
