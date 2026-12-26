import { included, steps, whatWeDo } from '../data/home'
import { AboutIntro } from '../sections/AboutIntro'
import { ScopeGrid } from '../sections/Scope'
import { HeroSlider } from '../sections/HeroSlider'
import { ProjectsCarousel } from '../sections/ProjectsCarousel'
import { ServicesIcons } from '../sections/ServicesIcons'
import { StatsPrinciples } from '../sections/StatsPrinciples'
import { StepCards } from '../sections/Cards'
import { WhatWeDo } from '../sections/WhatWeDo'

export function Home() {
  return (
    <>
      <HeroSlider />
      <AboutIntro />
      <WhatWeDo data={whatWeDo} />
      <StatsPrinciples />
      <ServicesIcons />
      <ProjectsCarousel />
      <ScopeGrid data={included} />
      <StepCards data={steps} />
    </>
  )
}
