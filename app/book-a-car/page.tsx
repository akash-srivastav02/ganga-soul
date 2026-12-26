import ServiceListing from '@/components/ServiceListing'
import { cars } from '@/data/cars'

export const metadata = {
  title: 'Book a Car in Varanasi | Soul of Kashi',
  description: 'Private cars with a local driver in Varanasi — hatchback, sedan, SUV, tempo traveller and luxury sedan for airport transfers and temple visits.',
}

export default function BookACarPage() {
  return (
    <ServiceListing
      eyebrow="PRIVATE TRANSFERS & SIGHTSEEING"
      crumb="Book a Car"
      title={<>Book a Car <span className="italic" style={{ color: '#C9A24B' }}>in Varanasi</span></>}
      subtitle="Private cars with a local driver, for airport transfers and temple visits"
      heroImage="/images/cars-hero.jpg"
      heroAlt="A clean white car on a Varanasi road beside the ghats at golden hour"
      heroCaption="Ganga Ghat Road, Varanasi at sunset"
      exploreLabel="Explore Cars"
      fromLine="from ₹1,999 per day onwards"
      sectionEyebrow="OUR FLEET"
      sectionTitle={<>Choose Your <span className="italic" style={{ color: '#C9A24B' }}>Car</span></>}
      sectionSub="Comfortable, well-maintained cars for every journey — from quick city rides to family group travel. All cars include a local driver."
      cards={cars.map((c) => ({ name: c.name, image: c.image, badge: c.badge, lines: [c.desc, `${c.seats} • ${c.bags}`], price: c.price, priceUnit: '/ day' }))}
      cols={5}
      footnote="* 80 km/day • Toll & taxes extra"
      trust={[
        { title: 'Verified Local Drivers', sub: 'Experienced & courteous', icon: 'shield' },
        { title: 'On-Time Pickup', sub: 'Airport, station & hotel', icon: 'clock' },
        { title: 'Clean & Sanitized Cars', sub: 'Well-maintained fleet', icon: 'sparkle' },
        { title: 'Transparent Pricing', sub: 'No hidden charges', icon: 'check' },
      ]}
      formTitle="Enquire about a car"
      formSubtitle="Tell us the car, date and route — we will confirm the driver and timings."
      itemPrefix="Car"
    />
  )
}
