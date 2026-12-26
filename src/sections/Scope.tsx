import { Carousel } from '../components/Carousel'
import { ScopeTile } from '../components/ScopeTile'
import { SectionHead } from '../components/SectionHead'

type GridProps = { data: { title: string; title2: string; items: string[] } }

export function ScopeGrid({ data }: GridProps) {
  return (
    <div
      className="section-full mobile-page-padding bg-gray p-t80 p-b10 bg-repeat"
      style={{ backgroundImage: 'url(/assets/images/webones/cuadricula.svg)' }}
    >
      <div className="container">
        <SectionHead title={data.title} />
        <div className="section-content">
          <div className="client-grid m-b40">
            <div className="row justify-content-center">
              {data.items.map((text) => (
                <div className="col-lg-4 col-md-4 col-sm-6 col-6 m-b30" key={text}>
                  <ScopeTile text={text} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="hilite-title text-left p-l50 text-uppercase">
        <strong>{data.title2}</strong>
      </div>
    </div>
  )
}

export function ScopeCarousel({ items }: { items: string[] }) {
  return (
    <div className="section-full mobile-page-padding p-tb30 bg-gray">
      <div className="container">
        <div className="section-content owl-btn-vertical-center">
          <Carousel
            className="home-client-carousel-2"
            loop
            autoplay={5000}
            gap={30}
            visible={{ 0: 1, 480: 2, 767: 3, 1000: 4 }}
            items={items.map((text) => (
              <div className="item" key={text}>
                <ScopeTile text={text} />
              </div>
            ))}
          />
        </div>
      </div>
    </div>
  )
}
