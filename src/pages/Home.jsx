import { Link } from 'react-router-dom'
import Slider from '../components/Slider'
import { Highlights, CourseExplorer, WhyUs, Steps, Gallery, CtaBanner, ContactList } from '../components/Common'
import { site } from '../data/site'
import { gallery } from '../data/gallery'
import usePageTitle from '../usePageTitle'

export function AboutBlock() {
  return (
    <div className="wrap about">
      <div className="about-img">
        <img src="/img/front-view.jpg" alt="Madhur Computers building in Shahpurakothi" />
        <img className="small" src="/img/theory-class-1.jpg" alt="Theory classroom" />
      </div>
      <div className="about-copy">
        <span className="label">About Us</span>
        <h2>A trusted name in computer education in Lakhimpur Kheri</h2>
        <p>{site.legalName} has been providing quality computer education for the past {site.years} years. We have been an accredited centre of NIELIT (formerly DOEACC) since {site.since}.</p>
        <p>Our aim is to empower students with practical knowledge, digital skills and career-oriented training, so they can find jobs or start their own work with confidence.</p>
        <div className="facts">
          <div><b>{site.years}+</b><span>Years of teaching</span></div>
          <div><b>9</b><span>Career courses</span></div>
          <div><b>{site.since}</b><span>NIELIT accredited</span></div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  usePageTitle()
  return (
    <>
      <Slider />
      <Highlights />

      <section className="section"><AboutBlock /></section>

      <section className="section alt">
        <div className="wrap"><CourseExplorer /></div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head center"><span className="label">Why Choose Us</span><h2>Why students choose Madhur Computers</h2></div>
          <WhyUs />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="head center"><span className="label">Admission</span><h2>Join in four simple steps</h2></div>
          <Steps />
          <div className="center-row"><Link className="btn btn-line" to="/admission">Admission details</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head center"><span className="label">Gallery</span><h2>Take a look at our campus</h2><p>Click any photo to view it larger.</p></div>
          <Gallery items={gallery} />
        </div>
      </section>

      <CtaBanner />

      <section className="section alt">
        <div className="wrap contact">
          <div>
            <div className="head" style={{ marginBottom: '2rem' }}><span className="label">Contact</span><h2>Visit or call us</h2></div>
            <ContactList />
          </div>
          <div className="map-card">
            <img src="/img/front-view.jpg" alt="Madhur Computers centre" />
            <div>
              <span><b>Madhur Computers</b>{site.shortAddress}</span>
              <a className="btn btn-primary" href={site.mapUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
