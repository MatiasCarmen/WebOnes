import { Accordion } from '../components/Accordion'
import { PageBanner } from '../components/PageBanner'
import { SectionHead } from '../components/SectionHead'
import { banner, highlights, questions } from '../data/faq'

export function Faq() {
  return (
    <>
      <PageBanner banner={banner} />
      <div className="section-full p-t80 p-b80 inner-page-padding">
        <div className="container">
          <div className="faq-1">
            <SectionHead title="Preguntas" />
            <div className="row">
              <div className="col-md-6 faq-list">
                {highlights.map((item) => (
                  <div key={item.question}>
                    <h4>{item.question}</h4>
                    <p>{item.answer}</p>
                  </div>
                ))}
              </div>
              <div className="col-md-6">
                <Accordion items={questions} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
