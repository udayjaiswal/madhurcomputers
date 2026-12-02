import { PageHeader, WhyUs, CtaBanner } from '../components/Common'
import { AboutBlock } from './Home'
import { site } from '../data/site'
import usePageTitle from '../usePageTitle'

export default function About() {
  usePageTitle('About Us', `${site.legalName} has taught computer skills in Lakhimpur Kheri for over ${site.years} years and is a NIELIT accredited centre since ${site.since}.`)
  return (
    <>
      <PageHeader title="About Us" crumbs={[{ label: 'About' }]}
        intro={`${site.years}+ years of computer education in Lakhimpur Kheri.`} image="/img/head-office.jpg" />

      <section className="section"><AboutBlock /></section>

      <section className="section alt">
        <div className="wrap">
          <div className="head"><span className="label">Accreditation</span><h2>NIELIT accredited since {site.since}</h2>
            <p>We are an accredited centre of NIELIT (National Institute of Electronics & Information Technology, formerly DOEACC), Government of India.</p>
          </div>
          <div className="accr">
            <div className="accr-card"><small>DOEACC 'O' Level · Accr. No.</small><b>{site.accreditation.oLevel}</b></div>
            <div className="accr-card"><small>DOEACC 'CCC' · E-Prov. No.</small><b>{site.accreditation.ccc}</b></div>
            <div className="accr-card"><small>Accredited since</small><b>{site.since}</b></div>
          </div>
          <img className="banner-img" src="/img/banner.jpg" alt="Madhur Computers banner showing O Level and CCC accreditation numbers" loading="lazy" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head center"><span className="label">Why Choose Us</span><h2>What makes us different</h2></div>
          <WhyUs />
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
