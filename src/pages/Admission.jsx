import { PageHeader, Steps, EnquiryForm, ContactList } from '../components/Common'
import Icon from '../components/Icon'
import usePageTitle from '../usePageTitle'

const documents = [
  'High School (10th) marksheet',
  'Intermediate (12th) marksheet, if passed',
  'Aadhaar card',
  'Passport size photographs',
  'Caste certificate (for scheme-based admissions)',
  'Income certificate (for scheme-based admissions)',
]

export default function Admission() {
  usePageTitle('Admission', 'How to take admission at Madhur Computers, Lakhimpur Kheri: steps, documents and enquiry.')
  return (
    <>
      <PageHeader title="Admission" crumbs={[{ label: 'Admission' }]}
        intro="Joining Madhur Computers is simple. Follow the steps below or send us an enquiry." image="/img/counsellor-office.jpg" />

      <section className="section">
        <div className="wrap">
          <div className="head center"><span className="label">Process</span><h2>Join in four simple steps</h2></div>
          <Steps />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="head"><span className="label">Documents</span><h2>Documents to bring</h2>
            <p>Please bring originals along with one photocopy of each. Requirements can differ by course, so confirm with us at the time of counselling.</p>
          </div>
          <ul className="docs">
            {documents.map((d) => <li key={d}><Icon name="file" />{d}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact">
          <div>
            <div className="head" style={{ marginBottom: '2rem' }}><span className="label">Enquiry</span><h2>Have a question before joining?</h2>
              <p>Fill in the form and it will open WhatsApp with your details ready to send. You can also call or visit us.</p>
            </div>
            <ContactList />
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
