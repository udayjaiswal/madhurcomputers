import { PageHeader, Gallery, CtaBanner } from '../components/Common'
import { gallery } from '../data/gallery'
import usePageTitle from '../usePageTitle'

export default function GalleryPage() {
  usePageTitle('Gallery', 'Photos of the Madhur Computers campus, computer labs and classrooms in Lakhimpur Kheri.')
  return (
    <>
      <PageHeader title="Gallery" crumbs={[{ label: 'Gallery' }]}
        intro="Our campus, computer labs and classrooms. Click any photo to view it larger." image="/img/practical-lab-1.jpg" />
      <section className="section">
        <div className="wrap"><Gallery items={gallery} /></div>
      </section>
      <CtaBanner />
    </>
  )
}
