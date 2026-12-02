import { Link } from 'react-router-dom'
import { SocialLinks } from './TopBar'
import { site, telHref } from '../data/site'
import { courses } from '../data/courses'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer>
      <div className="wrap f-grid">
        <div className="f-brand">
          <Link className="brand" to="/">
            <img src="/img/logo.jpg" alt="Madhur Computers logo" width="48" height="48" />
            <span><b>Madhur Computers</b><small>Since {site.since}</small></span>
          </Link>
          <p>NIELIT accredited computer education centre in Lakhimpur Kheri, teaching practical computer skills for over {site.years} years.</p>
          <SocialLinks className="f-social" />
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/admission">Admission</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Popular Courses</h4>
          <ul>
            {courses.slice(0, 5).map((c) => (
              <li key={c.slug}><Link to={`/courses/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>{site.address}</li>
            <li><a href={telHref(site.phones[0])}>{site.phones[0]}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="f-bottom">
        <div className="wrap">
          <span>© {YEAR} {site.legalName}. All rights reserved.</span>
          <span>NIELIT Accredited Centre · O Level Accr. No. {site.accreditation.oLevel} · CCC E-Prov. {site.accreditation.ccc}</span>
        </div>
      </div>
    </footer>
  )
}
