import { PageHeader, ContactList, EnquiryForm } from '../components/Common'
import { SocialLinks } from '../components/TopBar'
import { site } from '../data/site'
import usePageTitle from '../usePageTitle'

export default function Contact() {
  usePageTitle('Contact Us', `Contact Madhur Computers, ${site.address}. Phone ${site.phones[0]}.`)
  return (
    <>
      <PageHeader title="Contact Us" crumbs={[{ label: 'Contact' }]}
        intro="Visit our centre, call us or send an enquiry on WhatsApp." image="/img/reception-area.jpg" />

      <section className="section">
        <div className="wrap contact">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="head" style={{ marginBottom: 0 }}><span className="label">Get in touch</span><h2>We are happy to help</h2></div>
            <ContactList />
            <div>
              <p className="muted" style={{ marginBottom: '.75rem', fontWeight: 600 }}>Follow us</p>
              <SocialLinks className="f-social contact-social" />
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="map-card">
            <iframe title="Madhur Computers on Google Maps" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div>
              <span><b>Madhur Computers</b>{site.address}</span>
              <a className="btn btn-primary" href={site.mapUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
