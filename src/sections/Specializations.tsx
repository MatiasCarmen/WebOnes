import { Link } from 'react-router'
import { specializations } from '../data/services'

export function Specializations() {
  return (
    <div className="section-full mobile-page-padding p-t80 p-b50 bg-white">
      <div className="container">
        <div className="row">
          {specializations.map((item) => (
            <div className="col-lg-4 col-md-12 m-b30" key={item.serial}>
              <div
                className="bgcall-block d-flex flex-wrap justify-content-center align-content-end bg-cover overlay-wraper"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div className="overlay-main bg-black opacity-05" />
                <div className="bg-content-mid-outer">
                  <div className="bg-content-mid">
                    <div className="sx-icon-box-wraper center text-white">
                      <div className="icon-lg m-b15">
                        <span className="icon-cell">
                          <i className={item.icon} />
                        </span>
                      </div>
                      <div className="icon-content m-b30">
                        <h4 className="sx-tilte">
                          {' '}
                          <Link to="/contact" className="sx-text-white">
                            {item.title}
                          </Link>
                        </h4>
                        <p>{item.description}</p>
                      </div>
                    </div>
                    <span className="bgcall-block-number">{item.serial}</span>
                    <div className="bg-overlay" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
