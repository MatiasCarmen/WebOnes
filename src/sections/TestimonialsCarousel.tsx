import { Carousel } from '../components/Carousel'
import { SectionHead } from '../components/SectionHead'
import { testimonials } from '../data/about'

export function TestimonialsCarousel() {
  return (
    <div
      className="section-full mobile-page-padding bg-repeat p-t80 p-b80"
      style={{ backgroundImage: 'url(/assets/images/background/bg6.jpg)' }}
    >
      <div className="section-content">
        <div className="container">
          <SectionHead title={testimonials.title} align="center" />
          <Carousel
            className="testimonial-home-two owl-btn-vertical-center"
            loop
            gap={30}
            nav
            visible={{ 0: 1, 991: 2 }}
            items={testimonials.testimonials.map((item, i) => (
              <div className="item" key={i}>
                <div className="testimonial-1 hover-animation-1 bg-gray">
                  <div className="testimonial-detail clearfix">
                    <div className="testimonial-pic scale-in-center">
                      <img src={item.image} width="100" height="100" alt="" />
                    </div>
                    <span className="testimonial-position">{item.role}</span>
                    <h4 className="testimonial-name">{item.name}</h4>
                    <span className="fa fa-quote-right" />
                  </div>
                  <div className="testimonial-text">
                    <p>{item.quotes}</p>
                  </div>
                </div>
              </div>
            ))}
          />
        </div>
      </div>
    </div>
  )
}
