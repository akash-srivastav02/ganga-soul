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

export default function Footer() {
  return (
    <footer className="bg-[#FFF8E7] border-t border-[#e8dcc8] mt-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 min-w-0">
        <div>
          <p className="font-serif text-xl font-bold text-[#7B1E1E]">GANGA SOUL</p>
          <p className="text-[10px] tracking-[0.4em] text-[#E67E22]">VARANASI</p>
          <p className="mt-3 text-gray-600 text-sm leading-relaxed">Varanasi, felt — not just seen. Sunrise boats on the sacred river, evenings of fire and prayer, lanes older than memory, and the people who keep this ancient city alive.</p>
          <div className="flex gap-3 mt-5">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Ganga Soul on ${s.label}`} className="w-11 h-11 md:w-10 md:h-10 shrink-0 rounded-full bg-[#7B1E1E] text-white flex items-center justify-center hover:bg-[#E67E22] hover:-translate-y-0.5 transition duration-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-serif font-bold">Explore</h3>
          <ul className="mt-1 md:mt-3 space-y-0 md:space-y-2 text-sm">
            <li><Link href="/" className="flex items-center min-h-[44px] md:min-h-0 hover:text-[#7B1E1E]">Home</Link></li>
            <li><Link href="/itinerary" className="flex items-center min-h-[44px] md:min-h-0 hover:text-[#7B1E1E]">Itineraries</Link></li>
            <li><Link href="/places" className="flex items-center min-h-[44px] md:min-h-0 hover:text-[#7B1E1E]">Places</Link></li>
            <li><Link href="/experience" className="flex items-center min-h-[44px] md:min-h-0 hover:text-[#7B1E1E]">Experiences</Link></li>
            <li><Link href="/about" className="flex items-center min-h-[44px] md:min-h-0 hover:text-[#7B1E1E]">About</Link></li>
            <li><Link href="/contact" className="flex items-center min-h-[44px] md:min-h-0 hover:text-[#7B1E1E]">Plan my trip</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif font-bold">Contact</h3>
          <p className="mt-3 text-gray-600 text-sm leading-relaxed">Varanasi, Uttar Pradesh, India<br />Tell us when the river is calling you, and we will reply with a day-by-day plan made around your dates and your dreams.</p>
          <Link href="/contact" className="inline-flex items-center min-h-[44px] md:min-h-0 mt-2 md:mt-4 font-bold text-[#7B1E1E] text-sm">Send an enquiry →</Link>
        </div>
      </div>
      <p className="text-center px-5 py-4 text-gray-500 text-sm border-t font-serif italic break-words">© 2026 Ganga Soul, Varanasi — where the river remembers everything.</p>
    </footer>
  )
}
