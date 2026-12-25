'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { places } from '@/data/places'

const cats = ['All', 'Ghats', 'Temples', 'Sarnath', 'Other', 'Expansion']

// Guest-friendly names for the internal category values.
const catLabel: Record<string, string> = { Other: 'More to See', Expansion: 'Beyond Varanasi' }

const locationLine: Record<string, string> = {
  'dashashwamedh-ghat': 'Varanasi • Main Ghat',
  'assi-ghat': 'Varanasi • Southern End',
  'manikarnika-ghat': 'Varanasi • Central Ghats',
  'kashi-vishwanath-temple': 'Varanasi • Old City',
  'sarnath-dhamek-stupa': 'Sarnath • 10 km from Varanasi',
  'ramnagar-fort': 'Ramnagar • East Bank of Ganga',
  'ayodhya-ram-mandir': 'Ayodhya • 210 km from Varanasi',
  'vt-bhu-temple': 'Varanasi • BHU Campus',
  'sankat-mochan-temple': 'Varanasi • South Varanasi',
  'durga-temple': 'Varanasi • Durga Kund',
  'tulsi-manas-temple': 'Varanasi • South Varanasi',
  'bharat-mata-temple': 'Varanasi • Kashi Vidyapith',
  'alamgir-mosque': 'Varanasi • Panchganga Ghat',
  'kedar-ghat': 'Varanasi • Southern Ghats',
}

function Icon({ d, className = 'w-4 h-4' }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
const paths = {
  lotus: 'M12 20c-4 0-7-2.5-8-6 2.5 0 5 1 6.5 2.5C10 14 10.5 10 12 7c1.5 3 2 7 1.5 9.5C15 15 17.5 14 20 14c-1 3.5-4 6-8 6Z M5 20c2 1 4.5 1.5 7 1.5S17 21 19 20',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z',
  heart: 'M12 20.5C6 16.5 3 13.3 3 9.8 3 7 5 5 7.5 5c1.7 0 3.4.9 4.5 2.4C13.1 5.9 14.8 5 16.5 5 19 5 21 7 21 9.8c0 3.5-3 6.7-9 10.7Z',
  pin: 'M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2',
  walk: 'M13 4a1.8 1.8 0 1 0 0-.01M10 21l1.5-4L9 14l1-4 3 2 2.5 1M10 10l-2.5 2L5 13M11.5 17 14 19l1 2',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z M21 21l-4.3-4.3',
  temple: 'M12 3l2 4h-4l2-4Z M8 21v-7l4-5 4 5v7M5 21h14M10 21v-4h4v4',
  waves: 'M2 16c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 11c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M7 7l5-4 5 4',
  stupa: 'M12 3v3M8 21v-4a4 4 0 0 1 8 0v4M5 21h14M9 10h6',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z',
}
const catIcon: Record<string, string> = { All: paths.lotus, Ghats: paths.waves, Temples: paths.temple, Sarnath: paths.stupa, Other: paths.spark, Expansion: paths.compass }
const badgeColour: Record<string, string> = { Ghats: '#C9A24B', Temples: '#0B3D2E', Sarnath: '#7B1E1E', Other: '#B98A2F', Expansion: '#0B3D2E' }

export default function Places() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('loved')
  useEffect(() => { const c = new URLSearchParams(window.location.search).get('category'); if (c && cats.includes(c)) setCat(c) }, [])
  const pickCat = (c: string) => { setCat(c); const url = c === 'All' ? window.location.pathname : `${window.location.pathname}?category=${encodeURIComponent(c)}`; window.history.replaceState(null, '', url) }
  const filtered = places.filter((p) => (cat === 'All' || p.category === cat) && (p.name + ' ' + p.desc + ' ' + p.category).toLowerCase().includes(q.toLowerCase()))
  const shown = [...filtered].sort((a, b) => sort === 'az' ? a.name.localeCompare(b.name) : sort === 'category' ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name) : 0)

  return (
    <div className="bg-[#FFF8E7] overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8E7' }}>
        <div className="absolute inset-0">
          <Image src="/images/places-header.jpg" alt="Varanasi ghats at sunset" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,231,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8E7 0%, rgba(255,248,231,0.75) 28%, rgba(255,248,231,0.35) 45%, rgba(255,248,231,0) 55%, rgba(255,248,231,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8E7, transparent)' }} />
        </div>
        <div className="relative mx-auto px-4 sm:px-6 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]">
              <Link href="/" className="hover:underline" style={{ color: '#0B3D2E' }}>Home</Link>
              <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
              <span className="font-medium" style={{ color: '#B98A2F' }}>Places</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: '#B98A2F' }}>EXPLORE VARANASI &amp; BEYOND <span className="h-px w-10" style={{ backgroundColor: '#C9A24B' }} /></p>
            <h1 className="font-serif mt-5" style={{ color: '#0B3D2E', fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>Places <span className="italic" style={{ color: '#C9A24B' }}>to Discover</span></h1>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: '#5C4A38' }}>From the 84 ghats of the Ganga to sacred temples and ancient sites — handpicked places that hold the soul of Kashi and its timeless neighbours. Each one carries its story, what to expect, and the small etiquette that helps you arrive at ease.</p>
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-3 text-[13px] sm:text-sm font-medium" style={{ color: '#2B2118' }}>
              {[{ icon: paths.lotus, label: 'Curated Local Experiences' }, { icon: paths.compass, label: 'Authentic & Slow Travel' }, { icon: paths.heart, label: 'Soulful Journeys' }].map((chip, i) => (
                <span key={chip.label} className={`flex items-center gap-2 min-w-0 shrink ${i > 0 ? 'sm:border-l sm:border-[#E3CFA3] sm:pl-6' : ''}`}>
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FBEED3] flex items-center justify-center shrink-0" style={{ color: '#0B3D2E' }}><Icon d={chip.icon} className="w-4 h-4 sm:w-5 sm:h-5" /></span><span className="min-w-0 break-words">{chip.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4">
          <div className="flex gap-2 sm:gap-2.5 flex-wrap min-w-0" role="group" aria-label="Filter places by category">
            {cats.map((c) => (
              <button key={c} onClick={() => pickCat(c)} aria-pressed={cat === c} className="flex items-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer shadow-sm transition" style={cat === c ? { backgroundColor: '#0B3D2E', color: '#FFFFFF', border: '1px solid #0B3D2E' } : { backgroundColor: '#FFFDF6', color: '#0B3D2E', border: '1px solid #EFE3C8' }}>
                <Icon d={catIcon[c]} className="w-[18px] h-[18px] shrink-0" />{catLabel[c] || c}
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 w-full sm:w-auto min-w-0">
            <label className="relative block w-full sm:w-auto min-w-0">
              <span className="sr-only">Search places</span>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A6D4F]"><Icon d={paths.search} /></span>
              <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search places…" className="border border-[#D9C29A] bg-[#FFFDF6] rounded-full pl-11 pr-5 py-2.5 text-sm w-full sm:w-60 max-w-full outline-none focus:border-[#7B1E1E]" />
            </label>
            <label className="relative block w-full sm:w-auto min-w-0">
              <span className="sr-only">Sort places</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="appearance-none border border-[#D9C29A] bg-[#FFFDF6] rounded-full pl-5 pr-10 py-2.5 text-sm font-medium cursor-pointer outline-none focus:border-[#7B1E1E] w-full sm:w-auto max-w-full">
                <option value="loved">Sort: Most Loved</option>
                <option value="az">Sort: Name A–Z</option>
                <option value="category">Sort: Category</option>
              </select>
              <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#7B1E1E]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><path d="m6 9 6 6 6-6" /></svg></span>
            </label>
          </div>
        </div>
        <p className="text-sm text-[#8A6D4F] mt-4">{shown.length} {shown.length === 1 ? 'place' : 'places'} to explore{cat !== 'All' ? ` in ${catLabel[cat] || cat}` : ''}</p>
      </section>

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {shown.map((place) => (
            <article key={place.slug} className="relative bg-[#FFFDF6] rounded-[1.35rem] border border-[#EFE0C0] shadow-sm overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col min-w-0">
              <Link href={`/places/${place.slug}`} aria-label={`Explore ${place.name}`} className="absolute inset-0 z-10" />
              <div className="relative h-56 overflow-hidden shrink-0">
                <Image src={place.image} alt={place.name} fill className="object-cover group-hover:scale-105 transition duration-500" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                <span className="absolute top-4 left-4 text-white px-3 py-1 rounded-full text-[12px] font-bold tracking-widest uppercase shadow" style={{ backgroundColor: badgeColour[place.category] || '#0B3D2E' }}>{catLabel[place.category] || place.category}</span>
              </div>
              <div className="p-5 sm:p-6 flex flex-col grow min-w-0">
                <h2 className="text-2xl sm:text-[1.65rem] leading-tight text-[#5E1414] break-words">{place.name}</h2>
                <p className="mt-1.5 flex items-start sm:items-center gap-1.5 text-sm text-[#6B5138] break-words"><Icon d={paths.pin} className="w-4 h-4 mt-0.5 sm:mt-0 text-[#B85C0E] shrink-0" />{locationLine[place.slug] || `Varanasi • ${catLabel[place.category] || place.category}`}</p>
                <p className="mt-3 text-[15px] text-[#55453A] leading-relaxed break-words">{place.desc}</p>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-4 border-t border-[#EFE0C0] text-[13px]">
                    <span className="flex items-center gap-1.5 text-[#55453A] min-w-0"><Icon d={paths.clock} className="w-4 h-4 text-[#7B1E1E] shrink-0" />Best: {place.bestTime}</span>
                    <span className="font-semibold text-[#7B1E1E] whitespace-nowrap flex items-center gap-1">Explore Place <span aria-hidden="true">→</span></span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[#55453A]"><Icon d={paths.walk} className="w-4 h-4 text-[#7B1E1E] shrink-0" />Allow {place.time}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        {shown.length === 0 && <p className="py-10 text-[#6B5138]">No place answers to that name yet — try another category, or let the search rest.</p>}
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 pt-2">
        <div className="relative bg-[#FDF0D2] border border-[#EAD9B8] rounded-[1.75rem] px-5 py-7 sm:px-10 sm:py-8 flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-5 sm:gap-6 overflow-hidden">
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#7B1E1E] text-[#F5C97B] flex items-center justify-center shrink-0 shadow"><Icon d={paths.lotus} className="w-8 h-8 sm:w-9 sm:h-9" /></span>
          <div className="grow min-w-0 sm:min-w-56">
            <h2 className="text-[1.7rem] leading-tight sm:text-4xl text-[#5E1414] break-words">Can’t decide where to begin?</h2>
            <p className="mt-2 text-[#55453A] max-w-2xl break-words">Let our local hosts craft a soulful itinerary around the places that move you — so nothing sacred is rushed, and nothing beautiful is missed.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:flex-wrap w-full sm:w-auto">
            <Link href="/contact" className="border border-[#7B1E1E] text-[#7B1E1E] bg-[#FFFDF6]/60 px-6 py-3 rounded-full font-semibold hover:bg-[#7B1E1E] hover:text-white transition text-center">Talk to a Local Expert →</Link>
            <Link href="/experience" className="bg-[#7B1E1E] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#5E1414] transition shadow text-center">View All Experiences →</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
