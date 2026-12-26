import { SectionHead } from '../components/SectionHead'
import { method } from '../data/about'

export function Method() {
  return (
    <div
      className="section-full p-t80 p-b50 sx-bg-secondry bg-no-repeat bg-bottom-center mobile-page-padding"
      style={{ backgroundImage: 'url(/assets/images/background/bg-map.png)' }}
    >
      <div className="container">
        <SectionHead title={method.title} align="center" />
        <div className="section-content">
          <div className="row">
            {method.steps.map((step) => (
              <div className="col-xl-6 col-lg-6 col-md-12 m-b30" key={step.title}>
                <div className="sx-box our-story text-white">
                  <div className="mt-media our-story-info d-flex justify-content-start">
                    <div className="our-story-time">
                      <span className="date">{step.day}</span>
                      <span className="month">{step.month}</span>
                    </div>
                    <h4 className="text-uppercase our-story-year">{step.group}</h4>
                  </div>
                  <div className="our-story-detail">
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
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
