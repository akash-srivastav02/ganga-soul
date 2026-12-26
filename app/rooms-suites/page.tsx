import ServiceListing from '@/components/ServiceListing'
import { rooms } from '@/data/rooms'

export const metadata = {
  title: 'Rooms & Suites in Varanasi | Soul of Kashi',
  description: 'Comfortable stays near the ghats in Varanasi, handpicked by our local team — standard, deluxe and premium rooms and suites.',
}

export default function RoomsSuitesPage() {
  return (
    <ServiceListing
      eyebrow="STAYS NEAR THE GHATS"
      crumb="Rooms & Suites"
      title={<>Rooms <span className="italic" style={{ color: '#C9A24B' }}>&amp;</span> Suites</>}
      subtitle="Comfortable stays near the ghats, handpicked by our local team"
      heroImage="/images/rooms-hero.jpg"
      heroAlt="An elegant hotel room with warm lighting and a view of the Ganges"
      heroCaption="Ganga View • Assi Ghat, Varanasi"
      exploreLabel="Explore Rooms"
      fromLine="from ₹2,499 per night onwards"
      sectionEyebrow="HANDPICKED STAYS • NEAR THE GHATS"
      sectionTitle={<>Choose Your <span className="italic" style={{ color: '#C9A24B' }}>Stay</span></>}
      sectionSub="Four categories, one promise — a clean, comfortable room close to the river, chosen by people who live in Kashi."
      cards={rooms.map((r) => ({ name: r.name, image: r.image, badge: r.view, lines: [`${r.guests} • ${r.size}`], amenities: r.amenities, price: r.price, priceUnit: '/ night' }))}
      cols={4}
      trust={[
        { title: 'Sanitised & Safe Stays', sub: 'Cleaned with care', icon: 'shield' },
        { title: '24x7 Local Support', sub: 'We are here every day', icon: 'phone' },
        { title: 'Close to Kashi Vishwanath & Ghats', sub: 'Walk to the river', icon: 'home' },
        { title: 'Handpicked by Local Experts', sub: 'Chosen by our team', icon: 'heart' },
      ]}
      formTitle="Enquire about a room"
      formSubtitle="Tell us the room, dates and guests — we will confirm availability and the best price."
      itemPrefix="Room"
    />
  )
}
