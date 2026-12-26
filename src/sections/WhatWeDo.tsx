import { Link } from 'react-router'
import { SectionHead } from '../components/SectionHead'

type Props = {
  data: {
    title: string
    work: { image: string; title: string; serial: string }[]
    subtitle: string
    description: string
  }
}

export function WhatWeDo({ data }: Props) {
  return (
    <div
      className="section-full mobile-page-padding bg-white p-t80 p-b30 bg-repeat overflow-hide"
      style={{ backgroundImage: 'url(/assets/images/background/bg-5.png)' }}
    >
      <div className="container right-half-bg-image-outer">
        <div
          className="right-half-bg-image bg-parallax bg-fixed bg-top-right"
          style={{ backgroundImage: 'url(/assets/images/webones/fondo-corrientes.svg)' }}
        />
        <SectionHead title={data.title} />
        <div className="section-content">
          <div className="row number-block-one-outer justify-content-center">
            {data.work.map((item) => (
              <div className="col-lg-4 col-md-6 col-sm-6 m-b30" key={item.serial}>
                <div className="number-block-one animate-in-to-top">
                  <img src={item.image} alt="" />
                  <div className="figcaption bg-white text-center p-a20">
                    <h4 className="m-a0">{item.title}</h4>
                  </div>
                  <div className="figcaption-number text-center sx-text-primary animate-in-to-top-content">
                    <span>{item.serial}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {data.subtitle && (
            <div className="large-title-block full-content bg-gray">
              <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="large-title">
                    <h3 className="m-tb0">{data.subtitle}</h3>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="large-title-info">
                    <p>{data.description}</p>
                    <div className="text-left">
                      <Link to="/about" className="site-button-link">
                        Conoce WebOnes
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
