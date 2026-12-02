import { useParams } from 'react-router-dom'
import { PageHeader, CourseCard, EnquiryForm } from '../components/Common'
import Icon from '../components/Icon'
import NotFound from './NotFound'
import { courses, getCourse } from '../data/courses'
import { waHref } from '../data/site'
import usePageTitle from '../usePageTitle'

export default function CourseDetail() {
  const { slug } = useParams()
  const course = getCourse(slug)
  usePageTitle(course ? `${course.name} Course` : 'Course not found', course?.short)
  if (!course) return <NotFound />

  const related = courses.filter((c) => c.slug !== course.slug && c.category === course.category).slice(0, 3)
  const fill = related.length < 3 ? courses.filter((c) => c.slug !== course.slug && !related.includes(c)).slice(0, 3 - related.length) : []

  return (
    <>
      <PageHeader title={course.fullName} intro={course.short}
        crumbs={[{ label: 'Courses', to: '/courses' }, { label: course.name }]} image="/img/practical-lab-2.jpg" />

      <section className="section">
        <div className="wrap cd">
          <div className="cd-main">
            <div>
              <h2>About this course</h2>
              <p>{course.about}</p>
            </div>

            {course.modules.length > 0 && (
              <div>
                <h2>Course modules</h2>
                <ul className="modules">
                  {course.modules.map((m) => (
                    <li className="module" key={m.code}><code>{m.code}</code><span>{m.title}</span></li>
                  ))}
                </ul>
              </div>
            )}

            {course.topics.length > 0 && (
              <div>
                <h2>What you will learn</h2>
                <ul className="topics">
                  {course.topics.map((t) => <li key={t}><Icon name="check" strokeWidth={2.5} />{t}</li>)}
                </ul>
              </div>
            )}

            <div>
              <h2>Career options</h2>
              <ul className="topics">
                {course.careers.map((t) => <li key={t}><Icon name="trend" />{t}</li>)}
              </ul>
            </div>

            <EnquiryForm defaultCourse={course.name} />
          </div>

          <aside className="cd-side">
            <span className={`badge${course.category === 'nielit' ? ' gold' : ''}`} style={{ alignSelf: 'flex-start' }}>{course.badge}</span>
            <dl>
              <div><dt>Duration</dt><dd>{course.duration}</dd></div>
              <div><dt>Eligibility</dt><dd>{course.eligibility}</dd></div>
              <div><dt>Certificate</dt><dd>{course.certificate}</dd></div>
              <div><dt>Medium</dt><dd>Hindi & English</dd></div>
              <div><dt>Fees</dt><dd>Contact us</dd></div>
            </dl>
            <a className="btn btn-gold btn-block" href={waHref(`Hello, I want details about the ${course.name} course.`)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" /> Ask on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="head"><span className="label">More Courses</span><h2>You may also like</h2></div>
          <div className="related">
            {[...related, ...fill].map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        </div>
      </section>
    </>
  )
}
