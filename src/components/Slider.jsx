import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { waHref } from '../data/site'

const slides = [
  {
    image: '/img/front-view.jpg',
    tag: 'NIELIT Accredited Centre · Since 2003',
    title: 'Learn Today, Lead Tomorrow',
    text: 'Quality computer education in Lakhimpur Kheri for over 25 years, with government recognised O Level and CCC courses.',
    primary: { label: 'Explore Courses', to: '/courses' },
    secondary: { label: 'Contact Us', to: '/contact' },
  },
  {
    image: '/img/practical-lab-1.jpg',
    tag: 'Practical Training',
    title: 'Two Fully Equipped Computer Labs',
    text: 'Every class is backed by hands-on lab practice, so students learn by doing, not just by reading.',
    primary: { label: 'See Our Campus', to: '/gallery' },
    secondary: { label: 'How to Join', to: '/admission' },
  },
  {
    image: '/img/head-office.jpg',
    tag: 'Job-Ready Skills',
    title: 'From Accounting with GST to Python',
    text: 'Nine career-focused courses for government jobs, office work, business and IT careers.',
    primary: { label: 'View All Courses', to: '/courses' },
    secondary: { label: 'WhatsApp Us', href: waHref('Hello, I want to know about your courses.') },
  },
]

const DELAY = 6000

export default function Slider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(0)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const go = (i) => setIndex((i + slides.length) % slides.length)

  useEffect(() => {
    if (paused || reduce) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), DELAY)
    return () => clearTimeout(t)
  }, [index, paused, reduce])

  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
      }}
    >
      <div className="bgs" aria-hidden="true">
        {slides.map((s, i) => <img key={s.image} className={i === index ? 'on' : ''} src={s.image} alt="" />)}
      </div>

      <div className="slides wrap">
        {slides.map((s, i) => {
          const Heading = i === 0 ? 'h1' : 'h2'
          return (
            <div key={s.title} className={`slide${i === index ? ' on' : ''}`} role="group"
              aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} aria-hidden={i !== index}>
              <span className="tag">{s.tag}</span>
              <Heading>{s.title}</Heading>
              <p>{s.text}</p>
              <div className="ctas">
                <Link className="btn btn-gold" to={s.primary.to} tabIndex={i === index ? 0 : -1}>{s.primary.label}</Link>
                {s.secondary.href ? (
                  <a className="btn btn-light" href={s.secondary.href} target="_blank" rel="noopener noreferrer" tabIndex={i === index ? 0 : -1}>{s.secondary.label}</a>
                ) : (
                  <Link className="btn btn-light" to={s.secondary.to} tabIndex={i === index ? 0 : -1}>{s.secondary.label}</Link>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="s-nav">
        <div className="wrap">
          <div className="dots">
            {slides.map((s, i) => (
              <button key={s.title} className={`dot${i === index ? ' on' : ''}`} aria-label={`Go to slide ${i + 1}`} onClick={() => go(i)} />
            ))}
          </div>
          <div className="arrows">
            <button className="arrow" aria-label="Previous slide" onClick={() => go(index - 1)}><Icon name="left" strokeWidth={2.5} /></button>
            <button className="arrow" aria-label="Next slide" onClick={() => go(index + 1)}><Icon name="right" strokeWidth={2.5} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
