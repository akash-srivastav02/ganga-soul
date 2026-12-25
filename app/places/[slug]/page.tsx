import Link from 'next/link'
import Image from 'next/image'
import { places } from '@/data/places'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }))
}

const locationLine: Record<string, string> = {
  'dashashwamedh-ghat': 'Central Ghats, Varanasi',
  'assi-ghat': 'Southern End, Varanasi',
  'manikarnika-ghat': 'Central Ghats, Varanasi',
  'kashi-vishwanath-temple': 'Old City, Varanasi',
  'sarnath-dhamek-stupa': 'Sarnath, 10 km from Varanasi',
  'ramnagar-fort': 'East Bank of the Ganga',
  'ayodhya-ram-mandir': 'Ayodhya, 210 km from Varanasi',
  'vt-bhu-temple': 'BHU Campus, Varanasi',
  'sankat-mochan-temple': 'South Varanasi',
  'durga-temple': 'Durga Kund, Varanasi',
  'tulsi-manas-temple': 'South Varanasi',
  'bharat-mata-temple': 'Kashi Vidyapith, Varanasi',
  'alamgir-mosque': 'Panchganga Ghat, Varanasi',
  'kedar-ghat': 'Southern Ghats, Varanasi',
}

// Guest-friendly names for the internal category values.
const catLabel: Record<string, string> = { Other: 'More to See', Expansion: 'Beyond Varanasi' }

// Unique supporting images (none of these is any place's own hero image)
const momentsPool = [
  { src: '/images/evening-ghat.jpg', caption: 'Evening light on the ghats' },
  { src: '/images/boat-ride.jpg', caption: 'On the river at dusk' },
  { src: '/images/old-city.jpg', caption: 'Lanes of the old city' },
  { src: '/images/hero-varanasi.jpg', caption: 'The waterfront of Kashi' },
  { src: '/images/home-devotion.jpg', caption: 'Devotion in the morning light' },
  { src: '/images/home-stillness.jpg', caption: 'Stillness by the Ganga' },
  { src: '/images/exp-temples.jpg', caption: 'Temples of the old city' },
  { src: '/images/silk-weaving.jpg', caption: 'Hands at the loom' },
  { src: '/images/food-lassi.jpg', caption: 'A kulhad of Banarasi lassi' },
  { src: '/images/contact-river.jpg', caption: 'Boats waiting on the Ganga' },
  { src: '/images/preview-day1.jpg', caption: 'First light over Kashi' },
  { src: '/images/preview-day2.jpg', caption: 'An afternoon in the lanes' },
  { src: '/images/preview-day3.jpg', caption: 'Evening aarti glow' },
  { src: '/images/home-timeless.jpg', caption: 'Timeless Kashi' },
  { src: '/images/home-connection.jpg', caption: 'Meeting the city slowly' },
  { src: '/images/about-priests.jpg', caption: 'Priests preparing the aarti' },
  { src: '/images/about-guides.jpg', caption: 'Walking with a local guide' },
  { src: '/images/about-weavers.jpg', caption: 'Weavers of Banaras' },
  { src: '/images/exp-table.jpg', caption: 'Sharing a Banarasi table' },
  { src: '/images/about-story.jpg', caption: 'Stories the river keeps' },
]

function Icon({ d, className = 'w-4 h-4' }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
const paths = {
  lotus: 'M12 20c-4 0-7-2.5-8-6 2.5 0 5 1 6.5 2.5C10 14 10.5 10 12 7c1.5 3 2 7 1.5 9.5C15 15 17.5 14 20 14c-1 3.5-4 6-8 6Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2',
  pin: 'M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z',
  boat: 'M4 16l1.5 4h13L20 16M2 16h20M12 16V6M12 6l5 7H7l5-7Z',
  flame: 'M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .5 1.2 1.2 2 2 2.5C10.7 8 11 5.5 12 3Z',
  temple: 'M12 3l2 4h-4l2-4Z M8 21v-7l4-5 4 5v7M5 21h14M10 21v-4h4v4',
  music: 'M9 18V6l10-2v11M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  heart: 'M12 20.5C6 16.5 3 13.3 3 9.8 3 7 5 5 7.5 5c1.7 0 3.4.9 4.5 2.4C13.1 5.9 14.8 5 16.5 5 19 5 21 7 21 9.8c0 3.5-3 6.7-9 10.7Z',
  leaf: 'M5 19C5 10 11 4 20 4c0 9-6 15-15 15Z M5 19c3-6 7-10 12-12',
  walk: 'M13 4a1.8 1.8 0 1 0 0-.01M10 21l1.5-4L9 14l1-4 3 2 2.5 1M10 10l-2.5 2L5 13M11.5 17 14 19l1 2',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z M3 20c.8-3.2 3-5 6-5s5.2 1.8 6 5M16 5.5a3.5 3.5 0 0 1 0 6.6M18.5 15.4c1.6.8 2.7 2.3 3.2 4.6',
  image: 'M4 5h16v14H4z M4 16l5-5 3 3 3-3 5 5M9 9a1.5 1.5 0 1 0 0-.01',
  check: 'M4 12.5l5 5L20 6.5',
}
const highlightIcons = [paths.flame, paths.boat, paths.temple, paths.music, paths.spark, paths.lotus]

export default async function PlaceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = places.findIndex((p) => p.slug === slug)
  const place = places[index]
  if (!place) notFound()
  const sameCategory = places.filter((p) => p.slug !== slug && p.category === place.category)
  const others = places.filter((p) => p.slug !== slug && p.category !== place.category)
  const related = [...sameCategory, ...others].slice(0, 3)
  const location = locationLine[place.slug] || 'Varanasi'
  const start = (index * 4) % momentsPool.length
  const moments = [0, 1, 2].map((n) => momentsPool[(start + n) % momentsPool.length])
  const experienceImage = momentsPool[(start + 3) % momentsPool.length]

  const goodToKnow = [
    { icon: paths.clock, title: 'Best time', text: place.bestTime },
    { icon: paths.walk, title: 'How long to allow', text: place.time },
    { icon: paths.pin, title: 'Where it is', text: location },
    { icon: paths.leaf, title: 'Local tip', text: place.tips },
    { icon: paths.heart, title: 'Before you go', text: place.etiquette[0] },
  ]

  return (
    <div className="bg-[#FFF8E7] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center flex-wrap text-[#6B5138]">
          <Link href="/" className="hover:text-[#7B1E1E] hover:underline underline-offset-2" style={{ color: '#0B3D2E' }}>Home</Link>
          <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
          <Link href="/places" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Places</Link>
          <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
          <Link href={`/places?category=${encodeURIComponent(place.category)}`} className="hover:text-[#7B1E1E] hover:underline underline-offset-2">{catLabel[place.category] || place.category}</Link>
          <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-semibold min-w-0 break-words">{place.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="relative h-[600px] sm:h-[540px] rounded-[1.75rem] overflow-hidden shadow-xl">
          <Image src={place.image} alt={place.name} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-10 text-white min-w-0">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 border border-white/50 bg-black/25 backdrop-blur px-3.5 py-1.5 rounded-full text-[12px] tracking-[0.18em] sm:tracking-[0.22em] uppercase font-semibold break-words"><Icon d={paths.lotus} className="w-4 h-4 text-[#F5C97B] shrink-0" />{catLabel[place.category] || place.category} • {place.category === 'Expansion' ? 'Beyond Varanasi' : place.category === 'Sarnath' ? 'Sarnath' : 'Varanasi'}</span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl leading-[1.05] sm:leading-[1.02] mt-4 max-w-4xl break-words">{place.name}</h1>
            <p className="mt-3 text-base sm:text-xl italic font-serif max-w-3xl text-white/95 break-words">{place.desc}</p>
            <div className="flex gap-2 sm:gap-2.5 flex-wrap mt-5 text-xs sm:text-[13px] font-medium min-w-0">
              <span className="flex max-w-full items-center gap-1.5 border border-white/40 bg-black/30 backdrop-blur px-3 sm:px-3.5 py-1.5 rounded-full break-words"><Icon d={paths.clock} className="w-4 h-4 shrink-0" />Best: {place.bestTime}</span>
              <span className="flex max-w-full items-center gap-1.5 border border-white/40 bg-black/30 backdrop-blur px-3 sm:px-3.5 py-1.5 rounded-full break-words"><Icon d={paths.boat} className="w-4 h-4 shrink-0" />Allow: {place.time}</span>
              <span className="flex max-w-full items-center gap-1.5 border border-white/40 bg-black/30 backdrop-blur px-3 sm:px-3.5 py-1.5 rounded-full break-words"><Icon d={paths.pin} className="w-4 h-4 shrink-0" />{location}</span>
              <span className="hidden md:flex items-center gap-1.5 border border-white/40 bg-black/30 backdrop-blur px-3.5 py-1.5 rounded-full"><Icon d={paths.spark} />{place.highlights.slice(0, 2).join(' • ')}</span>
            </div>
          </div>
          <span className="hidden sm:flex absolute top-6 right-6 items-center gap-2 bg-[#FFF3D6]/90 text-[#4A2A18] text-xs font-medium px-3.5 py-2 rounded-full shadow"><Icon d={paths.image} />{place.name} • {location}</span>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-12 items-start">
        {/* Left column */}
        <div className="min-w-0">
          <p className="tracking-[0.3em] text-xs font-semibold text-[#B85C0E]">THE PLACE</p>
          <h2 className="text-[2rem] sm:text-5xl leading-tight mt-3 text-[#2A1D16] break-words">What {place.name} is,<br /><span className="italic text-[#7B1E1E]">and what it asks of you.</span></h2>
          <p className="mt-6 text-base sm:text-[17px] text-[#45362B] leading-relaxed break-words">{place.detail}</p>

          <h3 className="text-3xl mt-12 text-[#5E1414]">The story behind it</h3>
          <span className="block w-12 h-0.5 bg-[#E67E22] mt-2" />
          <p className="mt-4 text-[#45362B] leading-relaxed break-words">{place.story}</p>

          <h3 className="text-3xl mt-12 text-[#5E1414]">What to expect</h3>
          <span className="block w-12 h-0.5 bg-[#E67E22] mt-2" />
          <ul className="mt-5 space-y-3">
            {place.expect.map((x, i) => (
              <li key={x} className="flex gap-3 sm:gap-4 bg-[#FFFDF6] border border-[#EFE0C0] p-4 sm:p-5 rounded-2xl leading-relaxed text-[#45362B]">
                <span className="w-8 h-8 rounded-full bg-[#FBEED3] text-[#7B1E1E] font-serif font-bold flex items-center justify-center shrink-0">{i + 1}</span><span className="min-w-0 break-words">{x}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-3xl mt-12 text-[#5E1414]">Etiquette for visitors</h3>
          <span className="block w-12 h-0.5 bg-[#E67E22] mt-2" />
          <ul className="mt-5 bg-[#FDF0D2] border border-[#EAD9B8] rounded-2xl p-5 sm:p-6 space-y-3.5">
            {place.etiquette.map((x) => (
              <li key={x} className="flex gap-3 leading-relaxed text-[#45362B]"><span className="mt-0.5 text-[#7B1E1E] shrink-0"><Icon d={paths.check} className="w-5 h-5" /></span><span className="min-w-0 break-words">{x}</span></li>
            ))}
          </ul>

          <h3 className="text-3xl mt-12 text-[#5E1414]">Highlights</h3>
          <span className="block w-12 h-0.5 bg-[#E67E22] mt-2" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 sm:gap-y-6 mt-6">
            {place.highlights.map((h, i) => (
              <li key={h} className="flex gap-3.5 sm:gap-4 min-w-0">
                <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FBEED3] text-[#7B1E1E] flex items-center justify-center shrink-0"><Icon d={highlightIcons[i % highlightIcons.length]} className="w-6 h-6" /></span>
                <span className="font-serif text-base sm:text-lg leading-snug text-[#2A1D16] pt-1 min-w-0 break-words">{h}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4 mt-12 sm:mt-14">
            <h3 className="text-[1.7rem] leading-tight sm:text-3xl text-[#5E1414] break-words">{place.category === 'Ghats' ? 'Moments from the Ghat' : 'Moments to carry with you'}</h3>
            <Link href="/places" className="text-sm font-medium text-[#7B1E1E] hover:underline underline-offset-2 whitespace-nowrap shrink-0">View gallery →</Link>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-5">
            {moments.map((m) => (
              <figure key={m.src} className="min-w-0">
                <div className="relative h-24 sm:h-44 rounded-xl sm:rounded-2xl overflow-hidden">
                  <Image src={m.src} alt={m.caption} fill className="object-cover hover:scale-105 transition duration-500" sizes="(max-width:1024px) 33vw, 260px" />
                </div>
                <figcaption className="mt-2 text-[12px] leading-snug sm:text-sm text-[#6B5138] break-words">{m.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-x-8 gap-y-4 mt-10 pt-7 border-t border-[#EAD9B8]">
            <Link href="/places" className="font-semibold text-[#7B1E1E] hover:underline underline-offset-2">← Back to Places</Link>
            <Link href="/contact" className="bg-[#7B1E1E] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#5E1414] transition shadow w-full sm:w-auto text-center">Plan My Trip →</Link>
            <p className="text-sm text-[#6B5138] break-words">Let us craft your time at {place.name}.</p>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-7 lg:sticky lg:top-24 min-w-0 w-full">
          <div className="bg-[#FFFDF6] border border-[#EAD9B8] rounded-[1.35rem] p-5 sm:p-6 shadow-sm">
            <h3 className="flex items-center gap-2.5 text-xl text-[#5E1414]"><span className="text-[#B85C0E]"><Icon d={paths.leaf} className="w-5 h-5" /></span>Good to know</h3>
            <ul className="mt-4 divide-y divide-[#EFE0C0]">
              {goodToKnow.map((row) => (
                <li key={row.title} className="flex gap-3.5 py-4 first:pt-1 last:pb-0">
                  <span className="w-9 h-9 rounded-full bg-[#7B1E1E] text-white flex items-center justify-center shrink-0"><Icon d={row.icon} className="w-[18px] h-[18px]" /></span>
                  <span className="min-w-0"><span className="block font-semibold text-sm text-[#2A1D16] break-words">{row.title}</span><span className="block mt-0.5 text-sm leading-relaxed text-[#6B5138] break-words">{row.text}</span></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#FFFDF6] border border-[#EAD9B8] rounded-[1.35rem] overflow-hidden shadow-sm">
            <div className="relative h-44">
              <Image src={experienceImage.src} alt={experienceImage.caption} fill className="object-cover" sizes="380px" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="text-2xl leading-tight">Experience it with Soul of Kashi</h3>
                <p className="mt-1 text-sm text-white/90">A local host and unhurried pacing — {place.name} woven into your days in Kashi.</p>
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-[#EFE0C0] text-center py-4 px-1 sm:px-2">
              <div className="min-w-0 px-1"><p className="flex flex-wrap items-center justify-center gap-1 text-[12px] uppercase tracking-wide text-[#8A6D4F]"><Icon d={paths.clock} className="w-3.5 h-3.5 shrink-0" />Duration</p><p className="mt-1 text-[13px] sm:text-sm font-semibold text-[#2A1D16] break-words">{place.time}</p></div>
              <div className="min-w-0 px-1"><p className="flex flex-wrap items-center justify-center gap-1 text-[12px] uppercase tracking-wide text-[#8A6D4F]"><Icon d={paths.users} className="w-3.5 h-3.5 shrink-0" />Group</p><p className="mt-1 text-[13px] sm:text-sm font-semibold text-[#2A1D16] break-words">Private &amp; small</p></div>
              <div className="min-w-0 px-1"><p className="flex flex-wrap items-center justify-center gap-1 text-[12px] uppercase tracking-wide text-[#8A6D4F]"><Icon d={paths.leaf} className="w-3.5 h-3.5 shrink-0" />Pace</p><p className="mt-1 text-[13px] sm:text-sm font-semibold text-[#2A1D16] break-words">Unhurried</p></div>
            </div>
            <div className="px-5 pb-5">
              <Link href="/itinerary" className="block text-center border border-[#7B1E1E] text-[#7B1E1E] px-6 py-3 rounded-full font-semibold hover:bg-[#7B1E1E] hover:text-white transition">Explore Journeys →</Link>
            </div>
          </div>

          <div>
            <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
              <h3 className="text-2xl text-[#5E1414] break-words">More places to explore</h3>
              <Link href="/places" className="text-sm font-medium text-[#7B1E1E] hover:underline underline-offset-2 whitespace-nowrap shrink-0">View all places →</Link>
            </div>
            <div className="space-y-3.5 mt-4">
              {related.map((r) => (
                <Link key={r.slug} href={`/places/${r.slug}`} className="flex gap-3 sm:gap-4 bg-[#FFFDF6] border border-[#EFE0C0] p-3 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition group min-w-0">
                  <div className="relative w-20 sm:w-24 h-20 rounded-xl overflow-hidden shrink-0"><Image src={r.image} alt={r.name} fill className="object-cover group-hover:scale-105 transition duration-500" sizes="96px" /></div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-[#B85C0E] break-words">{catLabel[r.category] || r.category}</p>
                    <p className="font-serif font-semibold text-[#2A1D16] leading-snug mt-0.5 break-words">{r.name}</p>
                    <p className="text-[13px] text-[#6B5138] leading-snug mt-1 break-words">{r.desc}</p>
                  </div>
                  <span aria-hidden="true" className="self-center text-[#7B1E1E] font-semibold shrink-0">→</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
