import { Carousel } from '../components/Carousel'
import { SectionHead } from '../components/SectionHead'
import { workSteps } from '../data/about'

export function WorkSteps() {
  return (
    <div
      className="section-full mobile-page-padding bg-repeat p-t80 p-b80"
      style={{ backgroundImage: 'url(/assets/images/webones/cuadricula.svg)' }}
    >
      <div className="section-content">
        <div className="container">
          <SectionHead title={workSteps.title} align="center" />
          <Carousel
            className="testimonial-home-two owl-btn-vertical-center"
            loop
            gap={30}
            nav
            visible={{ 0: 1, 991: 2 }}
            items={workSteps.items.map((item, i) => (
              <div className="item" key={i}>
                <div className="testimonial-1 hover-animation-1 bg-gray">
                  <div className="testimonial-detail clearfix">
                    <div className="testimonial-pic scale-in-center">
                      <img src={item.image} width="100" height="100" alt="" />
                    </div>
                    <span className="testimonial-position">{item.role}</span>
                    <h4 className="testimonial-name">{item.name}</h4>
                  </div>
                  <div className="testimonial-text">
                    <p>{item.text}</p>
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
