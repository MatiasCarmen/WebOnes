import { PageBanner } from '../components/PageBanner'
import { banner, team, whatWeDo } from '../data/about'
import { AboutStory } from '../sections/AboutStory'
import { Awards } from '../sections/Awards'
import { Experts } from '../sections/Team'
import { TestimonialsCarousel } from '../sections/TestimonialsCarousel'
import { WhatWeDo } from '../sections/WhatWeDo'

export function About() {
  return (
    <>
      <PageBanner banner={banner} />
      <AboutStory />
      <WhatWeDo data={whatWeDo} />
      <Awards />
      <Experts data={team} />
      <TestimonialsCarousel />
    </>
  )
}
