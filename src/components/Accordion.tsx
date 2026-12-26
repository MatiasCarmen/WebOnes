import { useId, useState } from 'react'

type Props = { items: { question: string; answer: string }[] }

export function Accordion({ items }: Props) {
  const id = useId()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="sx-accordion acc-bg-gray">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div className="panel sx-panel" key={item.question}>
            <div className={`acod-head ${isOpen ? 'acc-actives' : ''}`}>
              <h4 className="acod-title">
                <a
                  href={`#${id}-${i}`}
                  role="button"
                  className={isOpen ? '' : 'collapsed'}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${i}`}
                  onClick={(event) => {
                    event.preventDefault()
                    setOpen(isOpen ? null : i)
                  }}
                >
                  {item.question}{' '}
                  <span className="indicator">
                    <i className="fa fa-plus" />
                  </span>
                </a>
              </h4>
            </div>
            <div id={`${id}-${i}`} className={`acod-collapse ${isOpen ? 'is-open' : ''}`} inert={!isOpen}>
              <div className="acod-body">
                <div className="acod-content p-a15">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
