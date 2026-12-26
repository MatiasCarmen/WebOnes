import { Link } from 'react-router'

export function NotFound() {
  return (
    <div className="section-full p-tb80 text-center">
      <div className="container">
        <h2>404</h2>
        <p>Page not found.</p>
        <Link to="/" className="site-button btn-half">
          <span>Go to home</span>
        </Link>
      </div>
    </div>
  )
}
