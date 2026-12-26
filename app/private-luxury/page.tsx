'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Reveal from '@/components/Reveal'

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const GOLD_DARK = '#B98A2F'
const CREAM = '#FDF6E9'
const PANEL = '#FBF1DE'
const CARD = '#FFFDF7'
const INK = '#2B2118'
const BODY = '#5C4A38'
const MUTED = '#7A6A58'
const PALE = '#E8C97A'
const PALE2 = '#F2D98C'
const LINE = '#EFE3C8'

const pillars = [
  {
    image: '/images/private-luxury-design-car.jpg',
    alt: 'A black private car with a driver welcoming guests in Varanasi',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H8.2c-.8 0-1.5.4-1.9 1.1L4.6 11l-2.1.3C1.6 11.5 1 12.2 1 13v3c0 .6.4 1 1 1h2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M9 17h6" strokeLinecap="round" /></svg>),
    title: 'Private Car',
    desc: 'Latest model Innova Crysta with captain seats, Wi-Fi, chilled water & refreshments. Airport transfers included.',
    foot: 'AC  •  4 Guests  •  Professional Driver',
  },
  {
    image: '/images/private-luxury-design-hotel.jpg',
    alt: 'A luxury heritage hotel bedroom with a river view in Varanasi',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 22h20" strokeLinecap="round" /><path d="M9 6h1M14 6h1M9 10h1M14 10h1M9 14h1M14 14h1" strokeLinecap="round" /><path d="M10 22v-4h4v4" strokeLinejoin="round" /></svg>),
    title: 'Premium Hotel',
    desc: 'Handpicked 5-star stays on the ghats — Taj Ganges, Amaya\'s & boutique heritage palaces with river views.',
    foot: '5-Star  •  River View  •  Breakfast Included',
  },
  {
    image: '/images/private-luxury-design-guide.jpg',
    alt: 'A local English-speaking guide talking with travellers on a Varanasi ghat',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="7" r="4" /></svg>),
    title: 'Personal English-Speaking Guide',
    desc: 'Dedicated local expert with deep knowledge of Varanasi\'s temples, rituals, history & stories.',
    foot: 'Licensed  •  Local  •  Fluent English',
  },
  {
    image: '/images/private-luxury-design-itinerary.jpg',
    alt: 'A travel map, journal, diya lamp and marigold flowers on a table',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-6 h-6" aria-hidden="true"><path d="M14.1 5.6 9 3 3.7 5.4A1 1 0 0 0 3 6.3v13.1a1 1 0 0 0 1.4.9L9 18l6 3 5.3-2.6a1 1 0 0 0 .7-.9V4.4a1 1 0 0 0-1.4-.9L15 6l-.9-.4Z" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 3v15M15 6v15" strokeLinecap="round" /></svg>),
    title: 'Customised Itinerary',
    desc: 'Every journey shaped to your interests — spiritual, cultural, wellness or photography.',
    foot: 'Flexible  •  Fully Personal  •  No Rush',
  },
]

const tiles = [
  {
    image: '/images/private-luxury-design-aarti.jpg',
    alt: 'Priests holding flaming lamps at the evening Ganga Aarti',
    title: 'Private Ganga Aarti',
    sub: 'Front-Row Blessing',
    desc: 'Private boat & reserved viewing at Dashashwamedh Ghat',
  },
  {
    image: '/images/private-luxury-premium.jpg',
    alt: 'A couple on a private boat ride on the Ganges at sunrise',
    title: 'Sunrise Boat Ride',
    sub: 'Dawn on the Ganges',
    desc: 'Private wooden boat with chai & guided commentary',
  },
  {
    image: '/images/private-luxury-design-temple.jpg',
    alt: 'Devotees walking towards the golden spire of Kashi Vishwanath Temple',
    title: 'Temple Darshan',
    sub: 'Kashi Vishwanath VIP Darshan',
    desc: 'Assisted entry, rituals & flower offering',
  },
  {
    image: '/images/private-luxury-design-wellness.jpg',
    alt: 'Sunrise yoga on a Varanasi ghat beside the Ganges',
    title: 'Wellness & Culture',
    sub: 'Yoga, Silk & Local Flavours',
    desc: 'Sunrise yoga, Banarasi silk weavers & satvik cuisine',
  },
]

const standardBullets = [
  'Private AC car (Innova)',
  '3-star hotel',
  'Personal English-speaking guide',
  'Customised itinerary',
  'Airport pickup & drop',
  'Bottled water & assistance',
]

const premiumBullets = [
  'Private luxury car (Innova Crysta)',
  '4-star riverfront hotel',
  'Senior personal guide',
  'Customised itinerary + priority entries',
  'Sunrise boat & Ganga Aarti (private)',
  'Airport pickup & drop + refreshments',
  'Complimentary local SIM support',
]

const luxuryBullets = [
  'Private chauffeur & luxury car',
  '5-star stay with river view',
  'Private expert guide & dedicated concierge',
  'Customised itinerary + VIP entries',
  'Luxury private sunrise boat',
  'Ganga Aarti with VIP assistance',
  'Premium meals & refreshments',
]

export default function PrivateLuxury() {
  const router = useRouter()
  const [travelDates, setTravelDates] = useState('')
  const [triedDates, setTriedDates] = useState(false)
  return (
    <div className="overflow-x-clip" style={{ backgroundColor: CREAM, color: INK }}>
      <style>{`@media (max-width: 1023px) { .pl-hero-grid { grid-template-columns: 1fr !important; } .pl-moments-grid { grid-template-columns: 1fr !important; } .pl-moments-grid > * { grid-column: auto !important; grid-row: auto !important; } .pl-pricing-grid { grid-template-columns: 1fr !important; } .pl-pillars-grid { grid-template-columns: 1fr 1fr !important; } .pl-tiles-grid { grid-template-columns: 1fr 1fr !important; } .pl-cta-grid { grid-template-columns: 1fr !important; } } @media (max-width: 639px) { .pl-pillars-grid { grid-template-columns: 1fr !important; } .pl-tiles-grid { grid-template-columns: 1fr !important; } } @media (min-width: 1024px) { .pl-tiles-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: 1fr 1fr !important; height: 100% !important; } .pl-tiles-grid > div > a { height: 100% !important; } }`}</style>

      <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/private-luxury-design-hero.jpg" alt="A black private car in front of a heritage palace hotel on the Varanasi ghats at golden hour" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.9) 30%, rgba(255,248,236,0.65) 50%, rgba(255,248,236,0.45) 70%, rgba(255,248,236,0.35) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <div className="relative mx-auto px-3 sm:px-5 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]" style={{ color: BODY }}>
              <Link href="/" className="hover:underline" style={{ color: GREEN }}>Home</Link>
              <span className="mx-2" style={{ color: MUTED }}>/</span>
              <span className="font-medium" style={{ color: GOLD_DARK }}>Private &amp; Luxury</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: GOLD_DARK }}>PRIVATE AND LUXURY TOURS <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h1 className="font-serif mt-5" style={{ color: GREEN, fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>
              Private and <br /><span className="italic" style={{ color: GOLD }}>Luxury</span> Tours
            </h1>
            <p className="font-serif italic text-xl sm:text-2xl mt-5" style={{ color: GREEN }}>Varanasi, at your own pace.</p>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: BODY }}>
              Discreet cars, handpicked stays, devoted guides and journeys tailored entirely to you — where the sacred city reveals itself in comfort, privacy and depth.
            </p>
            <div className="flex flex-col gap-3 mt-7 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: GREEN }}>Plan My Trip <span aria-hidden="true">→</span></Link>
            </div>
            <div className="mt-8 text-[12.5px]" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, color: BODY, backgroundColor: 'rgba(255,248,236,0.85)', borderRadius: 16, padding: 16 }}>
              <p><span className="font-bold" style={{ color: GREEN }}>5.0 ★★★★★</span><br />Rated by 2,400+ travellers</p>
              <p><span className="font-bold" style={{ color: GREEN }}>Licensed &amp; Insured</span><br />Local Varanasi Experts</p>
              <p><span className="font-bold" style={{ color: GREEN }}>Flexible Daily Departures</span><br />Daily departures, on your dates</p>
              <p><span className="font-bold" style={{ color: GREEN }}>Tailor-Made</span><br />Just For You</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 hidden sm:block backdrop-blur rounded-2xl px-5 py-3.5 shadow-lg" style={{ backgroundColor: 'rgba(255,255,255,0.9)', maxWidth: 260, zIndex: 10 }}>
          <p className="font-serif text-[17px] leading-snug" style={{ color: GREEN }}>Your private car, waiting at the palace hotel</p>
          <p className="text-[12px] mt-0.5" style={{ color: MUTED }}>Varanasi</p>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 mt-4 sm:mt-6" style={{ maxWidth: 1400 }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 border rounded-2xl px-6 sm:px-10 py-6 text-center shadow-lg" style={{ backgroundColor: CARD, borderColor: LINE }}>
          <p><span className="block font-serif font-bold text-[16px]" style={{ color: GREEN }}>Based in Varanasi</span><span className="block text-[12.5px] mt-0.5" style={{ color: MUTED }}>Born &amp; raised on the ghats</span></p>
          <p><span className="block font-serif font-bold text-[16px]" style={{ color: GREEN }}>Small, Private Groups</span><span className="block text-[12.5px] mt-0.5" style={{ color: MUTED }}>Your family, your pace</span></p>
          <p><span className="block font-serif font-bold text-[16px]" style={{ color: GREEN }}>Sustainable &amp; Local</span><span className="block text-[12.5px] mt-0.5" style={{ color: MUTED }}>Supporting local artisans</span></p>
          <p><span className="block font-serif font-bold text-[16px]" style={{ color: GREEN }}>Since 2012</span><span className="block text-[12.5px] mt-0.5" style={{ color: MUTED }}>Trusted by travellers worldwide</span></p>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 py-12 sm:py-14" style={{ maxWidth: 1400 }}>
        <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>— CURATED FOR YOU —</p>
        <h2 className="font-serif text-center leading-[1.1] mt-3" style={{ color: GREEN, fontSize: 'clamp(32px, 3.5vw, 52px)' }}>Everything, <span className="italic" style={{ color: GOLD }}>Taken Care Of</span></h2>
        <p className="text-center text-[15px] mt-3 max-w-2xl mx-auto" style={{ color: BODY }}>Four pillars of a seamless private journey through Kashi — designed around you, delivered with quiet luxury.</p>
        <div className="pl-pillars-grid mt-9" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 24 }}>
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i * 70, 350)} className="h-full">
            <Link href="/contact" aria-label={`Plan a private journey — ${p.title}`} className="group h-full block bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 hover:shadow-xl transition duration-300">
              <div className="relative overflow-hidden" style={{ height: 180 }}>
                <Image src={p.image} alt={p.alt} fill className="object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute w-11 h-11 rounded-full text-white flex items-center justify-center shadow-md" style={{ bottom: 12, left: 12, backgroundColor: GOLD }} aria-hidden="true">{p.icon}</span>
              </div>
              <div className="p-5 pt-8">
                <h3 className="font-serif text-xl leading-snug" style={{ color: GREEN }}>{p.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: BODY }}>{p.desc}</p>
                <p className="mt-4 text-[12px] font-semibold tracking-[0.14em]" style={{ color: GOLD_DARK }}>{p.foot} <span aria-hidden="true">→</span></p>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 pb-12" style={{ maxWidth: 1400 }}>
        <div className="pl-moments-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, minmax(0, 1fr))', gap: 24, alignItems: 'start' }}>
          <div style={{ gridColumn: '1 / span 3', gridRow: 1, minWidth: 0 }}>
            <p className="flex items-center gap-2 tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>SPECIAL EXPERIENCES <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h2 className="font-serif leading-[1.12] mt-3" style={{ color: GREEN, fontSize: 38 }}>Moments That Stay With You&nbsp;<span className="italic" style={{ color: GOLD }}>Forever</span></h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: BODY }}>Beyond the sights, we open doors to Varanasi&apos;s most cherished experiences — privately arranged and respectfully guided.</p>
            <Link href="/experience" className="inline-flex mt-5 font-semibold text-[15px] transition duration-300 hover:brightness-125" style={{ color: GREEN }}>Explore All Experiences <span aria-hidden="true">→</span></Link>
            <div className="mt-8" style={{ borderLeft: '2px solid #C9A24B', paddingLeft: 16 }}>
              <p className="font-serif italic text-[16px] leading-relaxed" style={{ color: GREEN }}>&ldquo;We saw Varanasi not just as tourists, but as guests of the city itself.&rdquo;</p>
              <p className="mt-2 text-[13px]" style={{ color: MUTED }}>— Ananya &amp; Rohan, London</p>
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1', gridRow: 2, minWidth: 0 }}>
            <div className="pl-pricing-grid grid grid-cols-1 sm:grid-cols-3" style={{ gap: 24, alignItems: 'stretch' }}>
              <Reveal className="h-full">
              <article className="bg-white h-full rounded-2xl border shadow-lg hover:-translate-y-1 hover:shadow-xl transition duration-300 p-6 flex flex-col" style={{ borderColor: LINE }}>
                <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>STANDARD</p>
                <p className="font-serif text-center text-5xl leading-none font-bold mt-3" style={{ color: GREEN }}>$179</p>
                <p className="text-center text-[12.5px] mt-1" style={{ color: MUTED }}>/ person</p>
                <p className="text-center font-serif italic text-[15px] mt-2" style={{ color: GREEN }}>Comfortable &amp; thoughtful</p>
                <ul className="mt-5 space-y-2 text-[13.5px] flex-1" style={{ color: '#3A2E22', minHeight: 190 }}>
                  {standardBullets.map((b) => (
                    <li key={b} className="flex gap-2"><span className="font-bold" style={{ color: GOLD_DARK }} aria-hidden="true">✓</span><span>{b}</span></li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-6 inline-flex justify-center items-center min-h-[48px] border transition duration-300 hover:bg-[#0B3D2E] hover:text-white px-5 py-2.5 rounded-full font-semibold text-[14px]" style={{ borderColor: GREEN, color: GREEN }}>Select Standard</Link>
              </article>
              </Reveal>
              <Reveal delay={70} className="h-full">
              <article className="relative h-full rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition duration-300 p-6 pt-14 flex flex-col text-white" style={{ backgroundColor: GREEN, boxShadow: '0 14px 40px rgba(11,61,46,0.25)' }}>
                <span className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[12px] font-bold tracking-[0.16em] shadow" style={{ backgroundColor: GOLD, color: GREEN, whiteSpace: 'nowrap' }}>★ MOST POPULAR</span>
                <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: PALE }}>PREMIUM</p>
                <p className="font-serif text-center text-5xl leading-none font-bold mt-3">$279</p>
                <p className="text-center text-[12.5px] mt-1 text-white/85">/ person</p>
                <p className="text-center font-serif italic text-[15px] mt-2" style={{ color: PALE2 }}>Our most loved experience</p>
                <ul className="mt-5 space-y-2 text-[13.5px] text-white/90 flex-1" style={{ minHeight: 190 }}>
                  {premiumBullets.map((b) => (
                    <li key={b} className="flex gap-2"><span className="font-bold" style={{ color: PALE }} aria-hidden="true">✓</span><span>{b}</span></li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-6 inline-flex justify-center items-center min-h-[48px] transition duration-300 hover:brightness-110 px-5 py-2.5 rounded-full font-semibold text-[14px] shadow-lg" style={{ backgroundColor: GOLD, color: GREEN }}>Select Premium <span aria-hidden="true">→</span></Link>
              </article>
              </Reveal>
              <Reveal delay={140} className="h-full">
              <article className="bg-white h-full rounded-2xl border-2 shadow-lg hover:-translate-y-1 hover:shadow-xl transition duration-300 p-6 flex flex-col" style={{ borderColor: GOLD }}>
                <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>LUXURY</p>
                <p className="font-serif text-center text-5xl leading-none font-bold mt-3" style={{ color: GREEN }}>$449</p>
                <p className="text-center text-[12.5px] mt-1" style={{ color: MUTED }}>/ person</p>
                <p className="text-center font-serif italic text-[15px] mt-2" style={{ color: GREEN }}>The finest of Kashi</p>
                <ul className="mt-5 space-y-2 text-[13.5px] flex-1" style={{ color: '#3A2E22', minHeight: 190 }}>
                  {luxuryBullets.map((b) => (
                    <li key={b} className="flex gap-2"><span className="font-bold" style={{ color: GOLD_DARK }} aria-hidden="true">✓</span><span>{b}</span></li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-6 inline-flex justify-center items-center min-h-[48px] transition duration-300 hover:brightness-110 px-5 py-2.5 rounded-full font-semibold text-[14px] shadow-lg" style={{ backgroundColor: GOLD, color: GREEN }}>Select Luxury <span aria-hidden="true">→</span></Link>
              </article>
              </Reveal>
            </div>
            <p className="text-center text-[12.5px] mt-5" style={{ color: MUTED }}>All tours include taxes, tolls &amp; driver allowance &nbsp;•&nbsp; Free cancellation 7 or more days before departure &nbsp;•&nbsp; Transparent pricing</p>
          </div>

          <div style={{ gridColumn: '4 / span 9', gridRow: 1, minWidth: 0, alignSelf: 'stretch' }}>
            <div className="pl-tiles-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16, height: '100%' }}>
              {tiles.map((t, i) => (
                <Reveal key={t.title} delay={Math.min(i * 70, 350)} className="h-full">
                <Link href="/experience" className="group relative block rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 hover:shadow-xl transition duration-300" style={{ height: 168 }}>
                  <Image src={t.image} alt={t.alt} fill className="object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.25), transparent)' }} />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-[12px] font-bold tracking-[0.14em] leading-tight">{t.title.toUpperCase()}</p>
                    <p className="font-serif italic text-[13.5px] leading-tight mt-0.5">{t.sub}</p>
                    <p className="text-[12px] leading-snug text-white/85 mt-1">{t.desc}</p>
                  </div>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="text-white" style={{ backgroundColor: GREEN }}>
        <div className="pl-cta-grid mx-auto px-3 sm:px-5 py-12 sm:py-14 gap-10 items-center" style={{ maxWidth: 1400, display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <p className="font-serif text-2xl leading-snug" style={{ color: PALE2 }}>&ldquo;</p>
            <p className="font-serif italic text-xl sm:text-2xl leading-relaxed" style={{ marginTop: -8 }}>Flawless from arrival to farewell. Our guide&apos;s knowledge, the car&apos;s comfort, and that private sunrise boat — Varanasi will always feel like home.</p>
            <p className="mt-5 text-[14px] text-white/85"><span className="font-semibold text-white">Sophia &amp; James Mitchell</span><br />London, UK &nbsp;•&nbsp; Premium Tour, March 2024</p>
          </div>
          <div className="bg-[#FFF8EC] rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition duration-300" style={{ color: INK }}>
            <p className="tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>BEGIN YOUR JOURNEY</p>
            <h2 className="font-serif text-2xl sm:text-4xl leading-[1.1] mt-2" style={{ color: GREEN }}>Your Kashi&nbsp;<span className="italic" style={{ color: GOLD }}>Awaits.</span></h2>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: BODY }}>Tell us your dates and dreams — we will craft a private journey just for you.</p>
            <form
              className="mt-5"
              onBlur={() => setTriedDates(true)}
              onSubmit={(e) => {
                e.preventDefault()
                setTriedDates(true)
                if (travelDates) router.push('/contact')
              }}
            >
              <label htmlFor="travel-dates" className="block text-[13px] font-semibold" style={{ color: GREEN }}>Your travel dates</label>
              <input id="travel-dates" name="travel-dates" type="date" required value={travelDates} onChange={(e) => setTravelDates(e.target.value)} className="mt-2 w-full min-h-[48px] bg-white border rounded-full px-5 text-[14px] outline-none" style={{ borderColor: '#E3D3B0', color: INK }} />
              {triedDates && !travelDates && (<p className="text-[12px] mt-1.5" style={{ color: '#C0392B' }}>Please choose your travel dates</p>)}
              <button type="submit" disabled={!travelDates} className={travelDates ? 'mt-4 w-full inline-flex justify-center items-center min-h-[48px] transition duration-300 hover:brightness-110 text-white rounded-full font-semibold text-[15px] shadow-lg' : 'mt-4 w-full inline-flex justify-center items-center min-h-[48px] text-white rounded-full font-semibold text-[15px] opacity-50 cursor-not-allowed'} style={{ backgroundColor: GREEN }}>Start Planning <span aria-hidden="true">→</span></button>
            </form>
            <p className="mt-3 text-center text-[12.5px]" style={{ color: MUTED }}>Response within 12 hours &nbsp;•&nbsp; No obligation to book</p>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  )
}
