type Props = { title: string; align?: 'left' | 'center' }

/** Título de sección con el fondo de líneas en movimiento. */
export function SectionHead({ title, align = 'left' }: Props) {
  return (
    <div className="section-head">
      <div className={`sx-separator-outer separator-${align}`}>
        <div
          className="sx-separator bg-white bg-moving bg-repeat-x"
          style={{ backgroundImage: 'url(/assets/images/background/cross-line2.png)' }}
        >
          <h3 className="sep-line-one">{title}</h3>
        </div>
      </div>
    </div>
  )
}
