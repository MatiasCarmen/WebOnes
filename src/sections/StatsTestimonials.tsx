import { Carousel } from '../components/Carousel'
import { Counter } from '../components/Counter'
import { SectionHead } from '../components/SectionHead'
import { testimonials as data } from '../data/home'

export function StatsTestimonials() {
  return (
    <div className="section-full container-fluid">
      <div className="section-content">
        <div className="row">
          <div
            className="col-xl-6 col-lg-6 col-md-12 bg-gray bg-cover bg-no-repeat"
            style={{ backgroundImage: 'url(/assets/images/background/bg-8.jpg)' }}
          >
            <div className="sx-left-part mobile-page-padding">
              <SectionHead title={data.experience.title} />
              <div className="counter-blocks">
                <div className="row">
                  {data.experience.items.map((item) => (
                    <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6 m-b30" key={item.title}>
                      <div
                        className="sx-count text-black sx-icon-box-wraper bg-repeat bg-white p-a30"
                        style={{ backgroundImage: 'url(/assets/images/background/bg-5.png)' }}
                      >
                        <h2 className="st-count-number sx-text-primary text-left">
                          <Counter value={Number(item.count)} />
                        </h2>
                        <h4 className="m-tb0">{item.title}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className="col-xl-6 col-lg-6 col-md-12 bg-white bg-repeat"
            style={{ backgroundImage: 'url(/assets/images/background/bg-12.jpg)' }}
          >
            <div className="sx-right-part mobile-page-padding p-t80 p-b50">
              <SectionHead title={data.testimonials.title} />
              <Carousel
                className="testimonial-home number-slider"
                loop
                autoplay={6000}
                gap={30}
                dots
                items={data.testimonials.content.map((item, i) => (
                  <div className="item" key={i}>
                    <div className="testimonial-2 hover-animation-1">
                      <div className="testimonial-detail clearfix">
                        <div className="testimonial-pic shadow scale-in-center">
                          <img src={item.image} width="100" height="100" alt="" />
                        </div>
                        <h4 className="testimonial-name">{item.name}</h4>
                        <span className="testimonial-position">{item.role}</span>
                        <span className="fa fa-quote-right" />
                      </div>
                      <div className="testimonial-text bg-white shadow-sm">
                        <p>{item.quote}</p>
                      </div>
                    </div>
                  </div>
                ))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
