import { Link } from 'react-router'
import { SectionHead } from '../components/SectionHead'
import { services } from '../data/services'

export function ServicesCards() {
  return (
    <div
      className="section-full mobile-page-padding bg-gray p-t80 p-b50 bg-repeat overflow-hide"
      style={{ backgroundImage: 'url(/assets/images/background/bg-5.png)' }}
    >
      <div className="container">
        <div className="large-title-block text-center">
          <SectionHead title={services.title} />
        </div>
        <div className="section-content">
          <div className="row number-block-two-outer">
            {services.services.map((item) => (
              <div className="col-lg-4 col-md-6 col-sm-12 m-b30" key={item.serial}>
                <div className="number-block-two animate-in-to-top bdr-gray-light bdr-solid bdr-1">
                  <div className="figcaption bg-white p-a30">
                    <h4 className="m-t0">{item.title}</h4>
                    <p>{item.description}</p>
                    <Link to="/contact" className="site-button-link">
                      Contáctanos
                    </Link>
                    <div className="figcaption-number animate-in-to-top-content">
                      <span>{item.serial}</span>
                    </div>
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
