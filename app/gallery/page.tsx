'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import Reveal from '@/components/Reveal'

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const GOLD_DARK = '#B98A2F'
const CREAM = '#FFF8EC'
const CARD = '#FFFDF7'
const INK = '#2B2118'
const BODY = '#5C4A38'
const MUTED = '#7A6A58'
const LINE = '#EFE3C8'

const filters = ['All', 'Ghats', 'Aarti', 'Temples', 'Food', 'Boat Rides']

type Item = {
  image: string
  alt: string
  tag: string
  category: string
  title: string
  place: string
  video?: boolean
  duration?: string
  href?: string
  pos?: string
}

const items: Item[] = [
  { image: '/images/faqs-hero-ganges-dawn.jpg', alt: 'The Ganges at dawn, boats on the river', tag: 'GHATS', category: 'Ghats', title: 'Ghats at Sunrise', place: 'Assi Ghat, Varanasi' },
  { image: '/images/old-city.jpg', alt: 'A quiet lane in the old city', tag: 'HERITAGE', category: 'Other', title: 'Old City Lanes', place: "Kashi's Sacred By-Lanes" },
  { image: '/images/sankat-mochan.jpg', alt: 'Sankat Mochan Hanuman Temple in Varanasi', tag: 'TEMPLES', category: 'Temples', title: 'Sankat Mochan Temple', place: 'Sankat Mochan, Varanasi' },
  { image: '/images/tulsi-manas.jpg', alt: 'Tulsi Manas Temple in Varanasi', tag: 'TEMPLES', category: 'Temples', title: 'Tulsi Manas Temple', place: 'Tulsi Manas Temple, Varanasi' },
  { image: '/images/sarnath.jpg', alt: 'The Dhamek Stupa at Sarnath', tag: 'TEMPLES', category: 'Temples', title: 'Sarnath — Where Buddha Taught', place: 'Sarnath, near Varanasi' },
  { image: '/images/evening-ghat.jpg', alt: 'The ghats glowing at dusk', tag: 'GHATS', category: 'Ghats', title: 'Ghats at Dusk', place: 'Dashashwamedh Ghat' },
  { image: '/images/bharat-mata.jpg', alt: 'Bharat Mata Temple in Varanasi', tag: 'TEMPLES', category: 'Temples', title: 'Bharat Mata Temple', place: 'Bharat Mata Mandir, Varanasi' },
  { image: '/images/durga-temple.jpg', alt: 'Durga Temple in Varanasi', tag: 'TEMPLES', category: 'Temples', title: 'Durga Temple', place: 'Durga Kund, Varanasi' },
  { image: '/images/food-lassi.jpg', alt: 'A thick lassi in a clay cup', tag: 'FOOD', category: 'Food', title: 'Street Food of Kashi', place: 'Lassi, Kachori & Kulhad Chai — Street Food of Kashi' },
  { image: '/images/home-stillness.jpg', alt: 'Quiet morning stillness on the ghats', tag: 'FILM', category: 'Boat Rides', title: 'Sunrise on the Ganges', place: 'Watch the film', video: true, href: 'https://www.youtube.com/watch?v=lQWrxP3Ol-k' },
  { image: '/images/about-priests.jpg', alt: 'Priests preparing for the evening aarti', tag: 'AARTI', category: 'Aarti', title: 'Evening Aarti at Dashashwamedh', place: 'Dashashwamedh Ghat, Varanasi', href: '/experience/evening-ganga-aarti' },
  { image: '/images/kedar-ghat.jpg', alt: 'Kedar Ghat in the southern ghats', tag: 'GHATS', category: 'Ghats', title: 'Kedar Ghat', place: 'Southern Ghats, Varanasi' },
  { image: '/images/vt-bhu-temple.jpg', alt: 'Vishwanath Temple on the BHU campus', tag: 'TEMPLES', category: 'Temples', title: 'Vishwanath Temple, BHU', place: 'BHU Campus, Varanasi' },
  { image: '/images/alamgir-mosque.jpg', alt: 'Alamgir Mosque above Panchganga Ghat', tag: 'HERITAGE', category: 'Other', title: 'Alamgir Mosque', place: 'Panchganga Ghat, Varanasi', pos: 'center 30%' },
  { image: '/images/contact-river.jpg', alt: 'Diyas floating on the Ganges at dusk', tag: 'BOAT RIDES', category: 'Boat Rides', title: 'Diyas on the Ganges', place: 'Dashashwamedh Ghat, Varanasi' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? items : items.filter((i) => i.category === filter)
  return (
    <div className="overflow-x-clip" style={{ backgroundColor: CREAM, color: INK }}>
      <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/gallery-hero-ghats-dawn.jpg" alt="The ghats of Varanasi at dawn, boats on the Ganges in golden light" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.9) 30%, rgba(255,248,236,0.65) 50%, rgba(255,248,236,0.45) 70%, rgba(255,248,236,0.35) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <div className="relative mx-auto px-3 sm:px-5 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]" style={{ color: BODY }}>
              <Link href="/" className="hover:underline" style={{ color: GREEN }}>Home</Link>
              <span className="mx-2" style={{ color: MUTED }}>/</span>
              <span className="font-medium" style={{ color: GOLD_DARK }}>Gallery</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: GOLD_DARK }}>MOMENTS FROM KASHI <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h1 className="font-serif mt-5" style={{ color: GREEN, fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>Gallery &amp; <br /><span className="italic" style={{ color: GOLD }}>Travel Videos</span></h1>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: BODY }}>Moments from the ghats, temples and timeless lanes of Kashi — captured in light, prayer and stillness.</p>
            <div className="flex flex-col gap-3 mt-7 sm:flex-row sm:flex-wrap">
              <a href="https://www.youtube.com/watch?v=lQWrxP3Ol-k" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: GREEN }}>Watch Our Film</a>
              <Link href="/itinerary" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 border transition duration-300 hover:bg-white px-6 py-3 rounded-full font-semibold text-[15px]" style={{ borderColor: 'rgba(11,61,46,0.4)', color: GREEN, backgroundColor: '#FFFDF7' }}>Explore Journeys <span aria-hidden="true">→</span></Link>
            </div>
            <div className="flex flex-wrap gap-x-6 mt-8 pt-6 border-t text-[12.5px]" style={{ rowGap: 12, borderColor: 'rgba(11,61,46,0.1)', color: BODY }}>
              <p><span className="font-bold" style={{ color: GREEN }}>15 Moments</span><br />Photos &amp; films from Kashi</p>
              <p><span className="font-bold" style={{ color: GREEN }}>1 Film</span><br />Sunrise boat on the Ganga</p>
              <p><span className="font-bold" style={{ color: GREEN }}>5 Categories</span><br />Ghats, temples, food &amp; more</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 hidden sm:block backdrop-blur rounded-2xl px-5 py-3.5 shadow-lg" style={{ backgroundColor: 'rgba(255,255,255,0.9)', maxWidth: 260, zIndex: 10 }}>
          <p className="font-serif text-[17px] leading-snug" style={{ color: GREEN }}>Ghats at Dawn</p>
          <p className="text-[12px] mt-0.5" style={{ color: MUTED }}>The Ganges, Varanasi</p>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 py-12 sm:py-14" style={{ maxWidth: 1400 }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>— CAPTURED IN KASHI —</p>
            <h2 className="font-serif mt-2" style={{ color: GREEN, fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>Every frame tells a&nbsp;<span className="italic" style={{ color: GOLD }}>story</span></h2>
          </div>
          <p className="text-sm" style={{ color: MUTED }}>From sacred mornings to flame-lit evenings, every frame tells a story of devotion, heritage and quiet wonder.</p>
        </div>
        <div className="flex flex-wrap gap-2 mt-8">
          {filters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className="min-h-[44px] px-5 rounded-full border font-semibold text-[14px] transition duration-300 cursor-pointer" style={filter === f ? { backgroundColor: GREEN, borderColor: GREEN, color: '#FFF8EC' } : { backgroundColor: CARD, borderColor: LINE, color: GREEN }}>{f}</button>
          ))}
        </div>
        <p className="mt-4 text-[13px]" style={{ color: MUTED }}>Showing {shown.length} of {items.length} moments</p>
        <style>{`@media (min-width: 1024px) { .gallery-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; } }`}</style>
        <div className="gallery-grid gap-5 mt-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          {shown.map((item, i) => {
            const inner = (
              <>
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" style={{ objectPosition: item.pos || '50% 50%' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.15) 55%, transparent)' }} />
                <span className="absolute text-[12px] font-bold tracking-[0.14em]" style={{ backgroundColor: 'rgba(255,255,255,0.95)', color: GREEN, top: 12, left: 12, padding: '6px 12px', borderRadius: 999 }}>{item.tag}</span>
                {item.video && (
                  <span className="absolute inset-0 flex items-center justify-center"><span className="flex items-center justify-center w-14 h-14 rounded-full text-white text-[12px] font-bold tracking-wider shadow-xl" style={{ backgroundColor: GOLD }}>PLAY</span></span>
                )}
                {item.duration && (
                  <span className="absolute bottom-3 right-3 text-[12px] font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(0,0,0,0.6)', color: '#fff' }}>{item.duration}</span>
                )}
                <span className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <span className="block font-serif text-[19px] leading-snug">{item.title}</span>
                  <span className="block text-[12.5px] text-white/85 mt-0.5">{item.place}</span>
                </span>
              </>
            )
            return item.href ? (
              <Reveal key={item.title} delay={Math.min(i * 70, 350)} className="h-full">
              <Link href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="group relative block overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ height: 320 }}>{inner}</Link>
              </Reveal>
            ) : (
              <Reveal key={item.title} delay={Math.min(i * 70, 350)} className="h-full">
              <div className="group relative overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ height: 320 }}>{inner}</div>
              </Reveal>
            )
          })}
        </div>
        <p className="text-center mt-10 tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>— MOMENTS FROM THE JOURNEY —</p>
        <p className="text-center mt-3 text-sm" style={{ color: BODY }}>Want to see it for yourself? The sunrise boat and the evening aarti are part of every Soul of Kashi journey.</p>
        <div className="text-center mt-5">
          <Link href="/itinerary" className="inline-flex min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: GREEN }}>See the Journeys <span aria-hidden="true">→</span></Link>
        </div>

      </section>
      </Reveal>
    </div>
  )
}
