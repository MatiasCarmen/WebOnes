import { SectionHead } from '../components/SectionHead'
import { awards } from '../data/about'

export function Awards() {
  return (
    <div
      className="section-full p-t80 p-b50 sx-bg-secondry bg-no-repeat bg-bottom-center mobile-page-padding"
      style={{ backgroundImage: 'url(/assets/images/background/bg-map.png)' }}
    >
      <div className="container">
        <SectionHead title={awards.title} align="center" />
        <div className="section-content">
          <div className="row">
            {awards.achievements.map((award) => (
              <div className="col-xl-6 col-lg-6 col-md-12 m-b30" key={award.title}>
                <div className="sx-box our-story text-white">
                  <div className="mt-media our-story-info d-flex justify-content-start">
                    <div className="our-story-time">
                      <span className="date">{award.day}</span>
                      <span className="month">{award.month}</span>
                    </div>
                    <h4 className="text-uppercase our-story-year">{award.years}</h4>
                  </div>
                  <div className="our-story-detail">
                    <h4>{award.title}</h4>
                    <p>{award.description}</p>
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
