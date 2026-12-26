import { clients, team, whatWeDo } from '../data/home'
import { AboutIntro } from '../sections/AboutIntro'
import { ClientsGrid } from '../sections/Clients'
import { HeroSlider } from '../sections/HeroSlider'
import { ProjectsCarousel } from '../sections/ProjectsCarousel'
import { ServicesIcons } from '../sections/ServicesIcons'
import { StatsTestimonials } from '../sections/StatsTestimonials'
import { TeamGrid } from '../sections/Team'
import { WhatWeDo } from '../sections/WhatWeDo'

export function Home() {
  return (
    <>
      <HeroSlider />
      <AboutIntro />
      <WhatWeDo data={whatWeDo} />
      <StatsTestimonials />
      <ServicesIcons />
      <ProjectsCarousel />
      <ClientsGrid data={clients} />
      <TeamGrid data={team} />
    </>
  )
}
