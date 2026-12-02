import { PageHeader, CourseExplorer, CtaBanner } from '../components/Common'
import usePageTitle from '../usePageTitle'

export default function Courses() {
  usePageTitle('Courses', 'O Level, CCC, ADCA, Accounting with GST, Advanced Excel, MS Office, Python, Java, typing and Photoshop courses in Lakhimpur Kheri.')
  return (
    <>
      <PageHeader title="Our Courses" crumbs={[{ label: 'Courses' }]}
        intro="Government recognised NIELIT courses and job-ready skill courses, all with practical lab training."
        image="/img/practical-lab-1.jpg" />
      <section className="section">
        <div className="wrap"><CourseExplorer showHead={false} /></div>
      </section>
      <CtaBanner />
    </>
  )
}
