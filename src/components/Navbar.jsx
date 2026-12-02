import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon'
import { courses } from '../data/courses'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses', dropdown: true },
  { to: '/gallery', label: 'Gallery' },
  { to: '/admission', label: 'Admission' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  // The mobile menu remembers which page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState(null)
  const [subOpenOn, setSubOpenOn] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const open = openOn === pathname
  const subOpen = subOpenOn === pathname
  const setOpen = (fn) => setOpenOn(fn(open) ? pathname : null)
  const setSubOpen = (fn) => setSubOpenOn(fn(subOpen) ? pathname : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isMobile = () => window.matchMedia('(max-width: 960px)').matches

  return (
    <header className={`nav${open ? ' open' : ''}${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/img/logo.jpg" alt="Madhur Computers logo" width="48" height="48" />
          <span><b>Madhur Computers</b><small>NIELIT Accredited Centre</small></span>
        </Link>

        <ul className="menu">
          {links.map((l) =>
            l.dropdown ? (
              <li key={l.to} className={subOpen ? 'sub-open' : ''}>
                <NavLink
                  to={l.to}
                  onClick={(e) => { if (isMobile()) { e.preventDefault(); setSubOpen((s) => !s) } }}
                >
                  {l.label} <Icon name="chev" className="chev" strokeWidth={2.5} />
                </NavLink>
                <ul className="dropdown">
                  {courses.map((c) => (
                    <li key={c.slug}><NavLink to={`/courses/${c.slug}`}>{c.fullName.split(' – ')[0]}</NavLink></li>
                  ))}
                  <li><Link className="all" to="/courses">View all courses</Link></li>
                </ul>
              </li>
            ) : (
              <li key={l.to}><NavLink to={l.to} end={l.end}>{l.label}</NavLink></li>
            ),
          )}
        </ul>

        <Link className="btn btn-primary nav-cta" to="/contact">Enquire Now</Link>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
