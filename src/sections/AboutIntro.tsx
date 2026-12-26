import { Link } from 'react-router'
import { Carousel } from '../components/Carousel'
import { SectionHead } from '../components/SectionHead'
import { about } from '../data/home'

export function AboutIntro() {
  return (
    <div
      className="section-full mobile-page-padding p-t80 p-b80 bg-white bg-no-repeat bg-bottom-left"
      style={{ backgroundImage: 'url(/assets/images/background/bg-4.png)' }}
    >
      <div className="container">
        <SectionHead title={about.title} />
        <div className="section-content">
          <div className="row">
            <div className="col-lg-5 col-md-12 col-sm-12">
              <div className="about-home-left">
                <h3 className="m-t0 sx-tilte">{about.subtitle}</h3>
                <p>{about.description}</p>
                <div className="text-left">
                  <Link to="/about" className="site-button-secondry btn-half">
                    <span>Read More</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-7 col-md-12 col-sm-12">
              <div className="about-home-right">
                <Carousel
                  className="about-home number-slider owl-btn-vertical-center"
                  loop
                  autoplay={5000}
                  gap={30}
                  nav
                  dots
                  items={about.images.map(({ image }) => (
                    <div className="item" key={image}>
                      <div className="sx-img-effect zoom-slow">
                        <Link to="/about" aria-label={about.title}>
                          <img src={image} alt="" />
                        </Link>
                      </div>
                    </div>
                  ))}
                />
                <div className="about-home-before">
                  <img src="/assets/images/about-slider/1-ab.jpg" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
