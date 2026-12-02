// Small shared building blocks used across pages.
import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'
import { site, waHref, telHref } from '../data/site'
import { courses, categories } from '../data/courses'

export function WhatsAppButton() {
  return (
    <a className="wa" href={waHref('Hello Madhur Computers, I would like to know about your courses.')}
      target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <Icon name="whatsapp" />
    </a>
  )
}

export function PageHeader({ title, intro, crumbs = [], image = '/img/front-view.jpg' }) {
  return (
    <section className="page-header">
      <img src={image} alt="" />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: 'contents' }}>
              <span aria-hidden="true">/</span>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

export function Highlights() {
  const items = [
    { icon: 'cert', title: 'NIELIT Accredited', text: `O Level Accr. No. ${site.accreditation.oLevel}` },
    { icon: 'user', title: 'Experienced Faculty', text: 'Personal attention' },
    { icon: 'monitor', title: '2 Practical Labs', text: 'Hands-on learning' },
    { icon: 'rupee', title: 'Affordable Fees', text: 'Quality for everyone' },
  ]
  return (
    <section className="highlights">
      <div className="wrap hl-grid">
        {items.map((i) => (
          <div className="hl" key={i.title}>
            <span className="ic"><Icon name={i.icon} /></span>
            <div><b>{i.title}</b><span>{i.text}</span></div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function CourseCard({ course }) {
  return (
    <article className="course">
      <div className="top">
        <span className="ic"><Icon name={course.icon} /></span>
        <span className={`badge${course.category === 'nielit' ? ' gold' : ''}`}>{course.badge}</span>
      </div>
      <h3>{course.name}</h3>
      <p>{course.short}</p>
      <Link className="more" to={`/courses/${course.slug}`}>Learn more <Icon name="arrow" /></Link>
    </article>
  )
}

export function CourseExplorer({ title = 'Choose the right course for your career', showHead = true }) {
  const [filter, setFilter] = useState('all')
  const list = courses.filter((c) => filter === 'all' || c.category === filter)
  return (
    <>
      <div className="c-head">
        {showHead ? (
          <div className="head"><span className="label">Our Courses</span><h2>{title}</h2></div>
        ) : <span />}
        <div className="tabs" role="tablist" aria-label="Course categories">
          {categories.map((c) => (
            <button key={c.id} role="tab" aria-selected={filter === c.id} onClick={() => setFilter(c.id)}>{c.label}</button>
          ))}
        </div>
      </div>
      <div className="c-grid">
        {list.map((c) => <CourseCard key={c.slug} course={c} />)}
      </div>
    </>
  )
}

export function WhyUs() {
  const items = [
    { icon: 'star', title: `${site.years} Years of Excellence`, text: 'More than two decades of teaching and thousands of trained students.' },
    { icon: 'user', title: 'Experienced Faculty', text: 'Skilled teachers who track the progress of every student.' },
    { icon: 'monitor', title: 'Practical Training', text: 'Daily lab sessions alongside theory classes.' },
    { icon: 'dollar', title: 'Affordable Course Fees', text: 'Quality education that every student can afford.' },
    { icon: 'cap', title: 'Quality Education', text: 'Teaching aligned with the NIELIT syllabus and exam pattern.' },
    { icon: 'trend', title: 'Career-Oriented Learning', text: 'Skills for government jobs, private jobs and your own business.' },
  ]
  return (
    <div className="why-grid">
      {items.map((i) => (
        <div className="why" key={i.title}>
          <span className="ic"><Icon name={i.icon} /></span>
          <h3>{i.title}</h3>
          <p>{i.text}</p>
        </div>
      ))}
    </div>
  )
}

export function Steps() {
  const steps = [
    { title: 'Enquire', text: 'Call, WhatsApp or visit the centre to learn about courses.' },
    { title: 'Get Counselling', text: 'We help you pick the course that fits your goals.' },
    { title: 'Register', text: 'Submit your documents and pay the course fee.' },
    { title: 'Start Classes', text: 'Begin theory and lab classes and prepare for exams.' },
  ]
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li className="step" key={s.title}><span className="n">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>
      ))}
    </ol>
  )
}

export function CtaBanner() {
  return (
    <section className="section tight-top">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2>Start your computer career today</h2>
            <p>Call or message us for course details, fees and batch timings.</p>
          </div>
          <div className="ctas">
            <a className="btn btn-gold" href={waHref('Hello, I want to know about course fees and batch timings.')} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            <a className="btn btn-light" href={telHref(site.phones[0])}>{site.phones[0]}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactList() {
  return (
    <ul className="c-list">
      <li><span className="ic"><Icon name="pin" /></span><div><small>Address</small><b>{site.address}</b></div></li>
      <li>
        <span className="ic"><Icon name="phone" /></span>
        <div><small>Phone</small><b>{site.phones.map((p, i) => (
          <span key={p}>{i > 0 && ' · '}<a href={telHref(p)}>{p}</a></span>
        ))}</b></div>
      </li>
      <li><span className="ic"><Icon name="mail" /></span><div><small>Email</small><b><a href={`mailto:${site.email}`}>{site.email}</a></b></div></li>
    </ul>
  )
}

// Gallery grid with a click-to-enlarge lightbox
export function Gallery({ items, featureFirst = true }) {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [index, close, step])

  return (
    <>
      <div className="g-grid">
        {items.map((g, i) => (
          <button key={g.src} className={`g-item${featureFirst && i === 0 ? ' wide' : ''}`} onClick={() => setIndex(i)} aria-label={`View ${g.title}`}>
            <img src={g.src} alt={g.title} loading="lazy" />
            <span className="cap">{g.title}</span>
          </button>
        ))}
      </div>
      {index !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[index].title} onClick={(e) => e.target === e.currentTarget && close()}>
          <figure>
            <img src={items[index].src} alt={items[index].title} />
            <figcaption>{items[index].title} · {index + 1} / {items.length}</figcaption>
          </figure>
          <button className="lb-btn lb-close" aria-label="Close" onClick={close} autoFocus><Icon name="close" /></button>
          <button className="lb-btn lb-prev" aria-label="Previous photo" onClick={() => step(-1)}><Icon name="left" /></button>
          <button className="lb-btn lb-next" aria-label="Next photo" onClick={() => step(1)}><Icon name="right" /></button>
        </div>
      )}
    </>
  )
}

// Enquiry form: opens WhatsApp with the details pre-filled (no server needed)
export function EnquiryForm({ defaultCourse = '' }) {
  const [form, setForm] = useState({ name: '', phone: '', course: defaultCourse, message: '' })
  const [error, setError] = useState('')
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Please enter your name.')
    if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) return setError('Please enter a valid 10-digit mobile number.')
    setError('')
    const text = [
      'New enquiry from website',
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      form.course && `Course: ${form.course}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean).join('\n')
    window.open(waHref(text), '_blank', 'noopener')
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h3>Send an enquiry</h3>
      <div className="row">
        <div className="field">
          <label htmlFor="enq-name">Your name</label>
          <input id="enq-name" value={form.name} onChange={update('name')} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="enq-phone">Mobile number</label>
          <input id="enq-phone" value={form.phone} onChange={update('phone')} inputMode="tel" autoComplete="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="enq-course">Course</label>
        <select id="enq-course" value={form.course} onChange={update('course')}>
          <option value="">Not sure yet</option>
          {courses.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="enq-msg">Message (optional)</label>
        <textarea id="enq-msg" value={form.message} onChange={update('message')} />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary btn-block" type="submit"><Icon name="whatsapp" /> Send on WhatsApp</button>
      <p className="note">Your enquiry opens in WhatsApp and is sent to {site.phones[0]}.</p>
    </form>
  )
}
