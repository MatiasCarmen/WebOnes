import { Link } from 'react-router'

export function NotFound() {
  return (
    <div className="section-full p-tb80 text-center">
      <div className="container">
        <h2>404</h2>
        <p>No encontramos esta página.</p>
        <Link to="/" className="site-button btn-half">
          <span>Ir al inicio</span>
        </Link>
      </div>
    </div>
  )
}
