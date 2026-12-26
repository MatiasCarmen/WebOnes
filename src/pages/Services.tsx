import { PageBanner } from '../components/PageBanner'
import { banner, clients, whatWeDo } from '../data/services'
import { ClientsCarousel } from '../sections/Clients'
import { ServicesCards } from '../sections/ServicesCards'
import { Specializations } from '../sections/Specializations'
import { WhatWeDo } from '../sections/WhatWeDo'

export function Services() {
  return (
    <>
      <PageBanner banner={banner} />
      <WhatWeDo data={whatWeDo} />
      <ServicesCards />
      <Specializations />
      <ClientsCarousel images={clients} />
    </>
  )
}
