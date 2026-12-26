import ServiceListing from '@/components/ServiceListing'
import { temples } from '@/data/temples'

export const metadata = {
  title: 'Temples of Varanasi | Soul of Kashi',
  description: 'Visit the sacred temples of Kashi with a local guide — Kashi Vishwanath, Annapurna, Sankat Mochan, Kaal Bhairav, Durga and Tulsi Manas Mandir.',
}

export default function TemplesPage() {
  return (
    <ServiceListing
      eyebrow="GUIDED DARSHAN IN KASHI"
      crumb="Temples"
      title={<>Temples of Varanasi</>}
      subtitle="Visit the sacred temples of Kashi with a local guide"
      heroImage="/images/temples-hero.jpg"
      heroAlt="Temple spires and ghats of Varanasi at sunrise"
      exploreLabel="Explore Guided Darshan"
      fromLine="from ₹499 per visit onwards"
      sectionEyebrow="SACRED ABODES OF KASHI"
      sectionTitle={<>Six Temples, One <span className="italic" style={{ color: '#C9A24B' }}>Divine Journey</span></>}
      sectionSub="From the golden abode of Lord Shiva to Hanuman's Sankat Mochan — experience Kashi's living spiritual heritage, temple by temple."
      cards={temples.map((t) => ({ name: t.name, image: t.image, badge: t.tag, lines: [t.desc], price: t.price, priceUnit: 'per visit' }))}
      cols={3}
      formTitle="Enquire about a temple visit"
      formSubtitle="Tell us which temple and when — we will arrange a guided darshan with a local host."
      itemPrefix="Temple"
    />
  )
}
