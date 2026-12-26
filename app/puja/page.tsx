import ServiceListing from '@/components/ServiceListing'
import { pujas } from '@/data/pujas'

export const metadata = {
  title: 'Puja Booking in Varanasi | Soul of Kashi',
  description: 'Book sacred pujas in Kashi — Rudrabhishek, Mangala Aarti, Maha Mrityunjaya Jaap and more, with a trusted local priest at Kashi Vishwanath Temple and the ghats.',
}

export default function PujaPage() {
  return (
    <ServiceListing
      eyebrow="RITUALS WITH TRUSTED PRIESTS"
      crumb="Puja"
      title={<>Sacred <span className="italic" style={{ color: '#C9A24B' }}>Pujas</span> in Kashi</>}
      subtitle="Book a puja with a trusted local priest"
      heroImage="/images/puja-hero.jpg"
      heroAlt="Priest performing a puja with flowers and diyas at a Varanasi temple"
      exploreLabel="Explore Pujas"
      fromLine="from ₹1,100 onwards"
      sectionEyebrow="CHOOSE YOUR PUJA"
      sectionTitle={<>Book a <span className="italic" style={{ color: '#C9A24B' }}>Puja</span> in Kashi</>}
      sectionSub="Perform sacred rituals at Varanasi's holiest temples with experienced priests, complete samagri and seamless arrangements."
      cards={pujas.map((p) => ({ name: p.name, image: p.image, badge: p.duration, lines: [p.venue, `Duration: ${p.duration}`], price: p.price }))}
      cols={3}
      trust={[
        { title: 'Trusted Local Priests', sub: 'Verified & experienced', icon: 'shield' },
        { title: 'Complete Samagri', sub: 'Hassle-free arrangements', icon: 'sparkle' },
        { title: 'Secure Booking', sub: 'No payment now — enquire first', icon: 'check' },
        { title: 'On-ground Support', sub: 'Dedicated Kashi team', icon: 'users' },
      ]}
      formTitle="Enquire about a puja"
      formSubtitle="Tell us which puja and when — we will confirm the priest, samagri and timings."
      itemPrefix="Puja"
    />
  )
}
