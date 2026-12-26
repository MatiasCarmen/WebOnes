import { PageBanner } from '../components/PageBanner'
import { banner, included, whatWeDo } from '../data/services'
import { ScopeCarousel } from '../sections/Scope'
import { ServicesCards } from '../sections/ServicesCards'
import { Prepare } from '../sections/Prepare'
import { WhatWeDo } from '../sections/WhatWeDo'

export function Services() {
  return (
    <>
      <PageBanner banner={banner} />
      <WhatWeDo data={whatWeDo} />
      <ServicesCards />
      <Prepare />
      <ScopeCarousel items={included} />
    </>
  )
}
