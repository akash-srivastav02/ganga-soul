import Link from 'next/link'

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com',
    path: 'M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.9A6.1 6.1 0 1 0 18.1 12 6.1 6.1 0 0 0 12 5.9zm0 10.1A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm7.8-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    path: 'M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com',
    path: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z',
  },
  {
    label: 'X',
    href: 'https://x.com',
    path: 'M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.5l-5.8-7.6-6.7 7.6H.3l8.6-9.9L0 1.2h7.7l5.3 7 5.9-7zm-1.3 19.4h2L6.6 3.3H4.4z',
  },
]

const explore = [
  { href: '/about', label: 'About' },
  { href: '/', label: 'Home' },
  { href: '/itinerary', label: 'Journeys' },
  { href: '/places', label: 'Places' },
  { href: '/experience', label: 'Experience' },
  { href: '/private-luxury', label: 'Private & Luxury' },
  { href: '/puja', label: 'Puja' },
  { href: '/temples', label: 'Temples' },
  { href: '/book-a-car', label: 'Book a Car' },
  { href: '/rooms-suites', label: 'Rooms & Suites' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reviews', label: 'Guest Reviews' },
  { href: '/blog', label: 'Travel Blog' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/booking-policy', label: 'Booking & Cancellation Policy' },
  { href: '/contact', label: 'Plan My Trip' },
]

export default function Footer() {
  return (
    <footer className="mt-0">
      <div className="bg-[#FFF8EC] border-t-2" style={{ borderColor: '#C9A24B' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 min-w-0">
          <div>
            <h3 className="font-serif font-bold text-[17px]" style={{ color: '#0B3D2E' }}>Soul of Kashi</h3>
            <span className="block w-10 h-px mt-3" style={{ backgroundColor: '#C9A24B' }} aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed" style={{ color: '#5C4A38' }}>Small groups, unhurried pace, local guides — journeys along the Ganga, from a first glimpse of Varanasi to a full week in Kashi and Sarnath.</p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Soul of Kashi on ${s.label}`} className="w-10 h-10 shrink-0 rounded-full text-white flex items-center justify-center transition duration-300 hover:-translate-y-0.5" style={{ backgroundColor: '#0B3D2E' }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d={s.path} /></svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-serif font-bold text-[17px]" style={{ color: '#0B3D2E' }}>Explore</h3>
            <span className="block w-10 h-px mt-3" style={{ backgroundColor: '#C9A24B' }} aria-hidden="true" />
            <ul className="mt-4 grid grid-cols-2 gap-x-4 text-sm">
              {explore.map((l) => (
                <li key={l.href}><Link href={l.href} className="flex items-center min-h-[36px] transition hover:underline" style={{ color: '#3A2418' }}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif font-bold text-[17px]" style={{ color: '#0B3D2E' }}>Contact</h3>
            <span className="block w-10 h-px mt-3" style={{ backgroundColor: '#C9A24B' }} aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed" style={{ color: '#5C4A38' }}>Mint House, Nadesar, Varanasi<br />+91 91205 95762<br />Tell us when the river is calling you, and we will reply with a day-by-day plan made around your dates and your dreams.</p>
            <Link href="/contact" className="inline-flex items-center min-h-[44px] mt-3 font-bold text-sm transition hover:underline" style={{ color: '#0B3D2E' }}>Send an enquiry →</Link>
          </div>
        </div>
        <p className="text-center px-5 pt-5 pb-1 text-sm border-t font-serif italic" style={{ color: '#7A6A58', borderColor: '#EFE3C8' }}>© 2026 Soul of Kashi, Varanasi — where the river remembers everything.</p>
        <p className="text-center px-5 pb-5 text-[13px]" style={{ color: '#7A6A58' }}>Powered by Genoviq Social Vision Trust</p>
      </div>
    </footer>
  )
}
