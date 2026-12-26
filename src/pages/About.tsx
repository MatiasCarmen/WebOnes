import { PageBanner } from '../components/PageBanner'
import { banner, solutions, whatWeDo } from '../data/about'
import { AboutStory } from '../sections/AboutStory'
import { Method } from '../sections/Method'
import { SolutionCards } from '../sections/Cards'
import { WorkSteps } from '../sections/WorkSteps'
import { WhatWeDo } from '../sections/WhatWeDo'

export function About() {
  return (
    <>
      <PageBanner banner={banner} />
      <AboutStory />
      <WhatWeDo data={whatWeDo} />
      <Method />
      <SolutionCards data={solutions} />
      <WorkSteps />
    </>
  )
}
