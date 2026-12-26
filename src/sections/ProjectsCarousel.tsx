import { useState } from 'react'
import { Carousel } from '../components/Carousel'
import { Lightbox } from '../components/Lightbox'
import { SectionHead } from '../components/SectionHead'
import { projects } from '../data/home'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'col-one', label: 'Bathroom' },
  { id: 'col-two', label: 'Decoration' },
  { id: 'col-three', label: 'Kitchen' },
  { id: 'col-four', label: 'Living room' },
]

export function ProjectsCarousel() {
  const [filter, setFilter] = useState('all')
  const [openImage, setOpenImage] = useState<number | null>(null)
  const visible = projects.projects.filter((project) => filter === 'all' || project.category === filter)

  return (
    <div className="section-full mobile-page-padding p-t80 p-b50 bg-white">
      <div className="section-content">
        <div className="container">
          <SectionHead title={projects.title} align="center" />
        </div>
        <div className="filter-carousal-1-outer relative z-index1">
          <div className="container">
            <div className="text-center clearfix filter-pos-right shadow m-b30">
              <ul className="btn-filter-wrap">
                {filters.map(({ id, label }) => (
                  <li
                    key={id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={filter === id}
                    className={`btn-filter ${filter === id ? 'btn-active' : ''}`}
                    onClick={() => setFilter(id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        setFilter(id)
                      }
                    }}
                  >
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="filter-carousal-1 container-fluid p-b30">
            <div className="section-content">
              <Carousel
                key={filter}
                className="owl-carousel-filter owl-btn-bottom-center navigation-with-name"
                visible={{ 0: 1, 540: 2, 768: 3, 1136: 4, 1366: 5 }}
                gap={30}
                nav
                navText={['Prev', 'Next']}
                items={visible.map((project, i) => (
                  <div className="item fadingcol overflow-hide" key={project.image}>
                    <div className="sx-box image-hover-block">
                      <div className="sx-thum-bx">
                        <img src={project.image} alt="" />
                      </div>
                      <div className="sx-info p-t20 text-white">
                        <h4 className="sx-tilte">{project.title}</h4>
                        <p className="m-b0">{project.place}</p>
                      </div>
                      <a
                        className="mfp-link"
                        href={project.image}
                        aria-label={`Enlarge: ${project.title}`}
                        onClick={(event) => {
                          event.preventDefault()
                          setOpenImage(i)
                        }}
                      >
                        <i className="fa fa-arrows-alt" />
                      </a>
                    </div>
                  </div>
                ))}
              />
            </div>
          </div>
        </div>
      </div>
      {openImage !== null && (
        <Lightbox
          images={visible.map((project) => project.image)}
          index={openImage}
          onChange={setOpenImage}
          onClose={() => setOpenImage(null)}
        />
      )}
    </div>
  )
}
