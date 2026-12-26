import { Link } from 'react-router'

/** Recuadro de texto con el mismo efecto que tenían los logos de clientes. */
export function ScopeTile({ text }: { text: string }) {
  return (
    <Link to="/services" className="client-logo-pic scope-tile">
      <strong>{text}</strong>
      <div>
        <span>Ver más</span>
      </div>
    </Link>
  )
}
