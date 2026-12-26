import { Carousel } from '../components/Carousel'
import { ClientLogo } from '../components/ClientLogo'
import { SectionHead } from '../components/SectionHead'

type GridProps = { data: { title: string; title2: string; clients: string[] } }

export function ClientsGrid({ data }: GridProps) {
  return (
    <div
      className="section-full mobile-page-padding bg-gray p-t80 p-b10 bg-repeat"
      style={{ backgroundImage: 'url(/assets/images/background/bg-12.jpg)' }}
    >
      <div className="container">
        <SectionHead title={data.title} />
        <div className="section-content">
          <div className="client-grid m-b40">
            <div className="row justify-content-center">
              {data.clients.map((image) => (
                <div className="col-lg-3 col-md-4 col-sm-6 col-6 m-b30" key={image}>
                  <ClientLogo image={image} />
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

export function ClientsCarousel({ images }: { images: string[] }) {
  return (
    <div className="section-full mobile-page-padding p-tb30 bg-gray">
      <div className="container">
        <div className="section-content owl-btn-vertical-center">
          <Carousel
            className="home-client-carousel-2"
            loop
            autoplay={5000}
            gap={30}
            visible={{ 0: 2, 480: 3, 767: 4, 1000: 6 }}
            items={images.map((image) => (
              <div className="item" key={image}>
                <ClientLogo image={image} />
              </div>
            ))}
          />
        </div>
      </div>
    </div>
  )
}
