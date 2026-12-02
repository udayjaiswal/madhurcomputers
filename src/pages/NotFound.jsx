import { Link } from 'react-router-dom'
import usePageTitle from '../usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="section">
      <div className="wrap notfound">
        <b>404</b>
        <h1>Page not found</h1>
        <p className="muted">The page you are looking for does not exist or has moved.</p>
        <div className="ctas"><Link className="btn btn-primary" to="/">Go to Home</Link><Link className="btn btn-line" to="/courses">View Courses</Link></div>
      </div>
    </section>
  )
}
