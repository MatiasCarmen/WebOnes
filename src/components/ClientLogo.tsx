import { Link } from 'react-router'

export function ClientLogo({ image }: { image: string }) {
  return (
    <Link to="/about" className="client-logo-pic">
      <img src={image} alt="" />
      <div>
        <span>View More</span>
      </div>
    </Link>
  )
}
