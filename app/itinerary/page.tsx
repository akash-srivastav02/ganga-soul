'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { journeys } from '@/data/journeys'
import Reveal from '@/components/Reveal'

const filters: [string, string][] = [
  ['all', 'All Journeys'],
]

function Lotus({ className = 'w-10 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M32 4c3 6 3 12 0 18-3-6-3-12 0-18Z" />
      <path d="M18 10c5 3 8 8 9 14-6-1-10-5-12-11M46 10c-5 3-8 8-9 14 6-1 10-5 12-11" />
      <path d="M6 22c7 7 16 10 26 10s19-3 26-10c-8 1-14 0-20-3M6 22c8 1 14 0 20-3" />
      <path d="M14 36c6 2 12 3 18 3s12-1 18-3" strokeLinecap="round" />
    </svg>
  )
}

function StoryIcon({ time }: { time: string }) {
  const t = time.toLowerCase()
  if (t.includes('evening') || t.includes('night')) {
    return (
      <span className="w-11 h-11 shrink-0 rounded-full bg-[#6B0F1A] text-[#FBE3BC] flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a.6.6 0 0 0-.8-.7 10 10 0 1 0 13.5 13.5.6.6 0 0 0-.7-.8Z" /></svg>
      </span>
    )
  }
  return (
    <span className="w-11 h-11 shrink-0 rounded-full bg-[#FDEBC8] text-[#D97A26] flex items-center justify-center">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" strokeLinecap="round" />
      </svg>
    </span>
  )
}

const trustTop = [
  { title: 'Small Groups', text: 'Small groups, unhurried pace', icon: 'lotus' },
  { title: 'Local Guides', text: 'Deep-rooted, lived knowledge', icon: 'temple' },
  { title: 'Slow & Soulful', text: 'Unrushed, meaningful travel', icon: 'diya' },
]

const trustBottom = [
  { title: 'Curated by Locals', text: 'Born and blessed in Varanasi' },
  { title: 'Thoughtful Stays', text: 'Handpicked, soulful stays' },
  { title: 'Personal Care', text: 'On-trip host, always near' },
  { title: 'Responsible Travel', text: 'Respecting culture & river' },
]

export default function Journeys() {
  const [filter, setFilter] = useState('all')
  const shown = journeys.filter((j) => filter === 'all' || j.cats.includes(filter))

  return (
    <div className="bg-[#FFF8EC] text-[#2A1410] overflow-x-clip">
      <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/journey-5day.jpg" alt="A journey along the Ganges in Varanasi at golden hour" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.75) 28%, rgba(255,248,236,0.35) 45%, rgba(255,248,236,0) 55%, rgba(255,248,236,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <style>{`@media (max-width: 639px){.journeys-hero{min-height:440px!important;padding-top:2rem!important;padding-bottom:2rem!important}}`}</style>

        <div className="journeys-hero relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 flex flex-col justify-center" style={{ minHeight: 560 }}>
          <p className="text-[14px]">
            <Link href="/" className="hover:underline" style={{ color: '#0B3D2E' }}>Home</Link>
            <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
            <span className="font-medium" style={{ color: '#B98A2F' }}>Journeys</span>
          </p>

          <div className="min-w-0" style={{ maxWidth: 640 }}>
            <div>
              <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: '#B98A2F' }}>
                CURATED JOURNEYS <span className="h-px w-10" style={{ backgroundColor: '#C9A24B' }} />
              </p>
              <h1 className="font-serif mt-5" style={{ color: '#0B3D2E', fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>
                Choose Your <span className="italic" style={{ color: '#C9A24B' }}>Journey</span>
              </h1>
              <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: '#5C4A38' }}>
                Thoughtfully paced journeys along the Ganga — from a first glimpse of Varanasi to a full week in Kashi and Sarnath. Morning, afternoon and evening, each day has a story.
              </p>
              <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed" style={{ color: '#7A6A58' }}>
                Firelight on the river at dusk, temple bells before dawn, lanes older than memory — each journey guided gently, in simple English, at a human pace.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t" style={{ borderColor: 'rgba(11,61,46,0.1)', maxWidth: 640 }}>
              {trustTop.map((t) => (
                <div key={t.title} className="min-w-0">
                  <span className="flex" style={{ color: '#B98A2F' }}>
                    {t.icon === 'lotus' && <Lotus className="w-11 h-7" />}
                    {t.icon === 'temple' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true"><path d="M12 3l2 4h-4l2-4ZM8 21v-8l4-3 4 3v8M5 21h14M12 21v-5" strokeLinejoin="round" /></svg>
                    )}
                    {t.icon === 'diya' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true"><path d="M12 4c1.2 2.2 2.8 3.4 2.8 5.4a2.8 2.8 0 0 1-5.6 0C9.2 7.4 10.8 6.2 12 4Z" strokeLinejoin="round" /><path d="M4 16c2 2.6 4.8 4 8 4s6-1.4 8-4H4Z" strokeLinejoin="round" /></svg>
                    )}
                  </span>
                  <p className="font-serif text-[15px] sm:text-[17px] leading-tight mt-2" style={{ color: '#0B3D2E' }}>{t.title}</p>
                  <p className="text-[12px] leading-snug mt-1" style={{ color: '#7A6A58' }}>{t.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-10">
            <div className="flex gap-2 sm:gap-3 flex-wrap" role="group" aria-label="Filter journeys">
              {filters.map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setFilter(v)}
                  aria-pressed={filter === v}
                  className={
                    filter === v
                      ? 'bg-[#0B3D2E] text-white min-h-[44px] px-4 sm:px-6 py-2.5 rounded-full text-[13px] sm:text-[14px] font-semibold cursor-pointer shadow'
                      : 'border border-[#EFE3C8] bg-[#FFFDF7] text-[#0B3D2E] min-h-[44px] px-4 sm:px-6 py-2.5 rounded-full text-[13px] sm:text-[14px] font-semibold cursor-pointer hover:border-[#0B3D2E] transition'
                  }
                >
                  {l}
                </button>
              ))}
            </div>
            <p className="flex items-center gap-2 text-[14px] text-[#6B554B]">
              <span className="text-[#C96A24]"><Lotus className="w-7 h-5" /></span>
              {shown.length} {shown.length === 1 ? 'journey' : 'journeys'} <span aria-hidden="true">•</span> Handcrafted in Varanasi
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-9">
        {shown.length === 0 ? (
          <p className="text-center py-16 text-[#6B554B]">No journeys in this collection yet — try another filter, or <Link href="/contact" className="underline font-semibold text-[#6B0F1A]">ask us to craft one</Link>.</p>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7 items-stretch">
            {shown.map((j, i) => (
              <Reveal key={j.slug} delay={Math.min(i * 70, 350)} className="h-full">
              <article className="group h-full bg-white rounded-[24px] shadow-[0_14px_40px_rgba(107,15,26,0.10)] overflow-hidden hover:shadow-[0_22px_55px_rgba(107,15,26,0.17)] hover:-translate-y-1 transition duration-300 flex flex-col">
                <div className="relative h-[210px] sm:h-[248px] overflow-hidden shrink-0">
                  <Link href={`/itinerary/${j.slug}`} className="block absolute inset-0" aria-label={`View ${j.title} ${j.title2}`}>
                    <Image src={j.image} alt={`${j.title} ${j.title2}`} fill className="object-cover group-hover:scale-105 transition duration-700" style={{ objectPosition: j.image.includes('sarnath') ? 'center 20%' : 'center center' }} />
                  </Link>
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 bg-[#FFF6E3]/95 text-[#6B0F1A] px-3.5 py-1.5 rounded-full text-[12px] font-bold tracking-[0.12em] pointer-events-none">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>
                    {j.days}
                  </span>
                  {j.popular && (
                    <span className="absolute pointer-events-none" style={{ top: 24, right: -62, transform: 'rotate(45deg)', backgroundColor: '#E8762D', color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', padding: '5px 40px', boxShadow: '0 2px 8px rgba(0,0,0,0.25)', whiteSpace: 'nowrap', zIndex: 5 }}>★ MOST POPULAR</span>
                  )}
                </div>

                <div className="p-5 sm:p-7 flex flex-col flex-1 min-w-0">
                  <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.22em] text-[#7A5F52]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-4 h-4 text-[#C96A24]" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg>
                    {j.tag}
                  </p>
                  <Link href={`/itinerary/${j.slug}`}>
                    <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.12] mt-3 text-[#4A0E16]">
                      {j.title}<br /><span className="italic text-[#E8762D]">{j.title2}</span>
                    </h2>
                  </Link>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5C463C]">{j.desc}</p>
                  {j.price && <p className="mt-3 font-serif text-[22px] font-bold text-[#6B0F1A]">From {j.price}</p>}
                  <p className="mt-2 font-serif italic text-[15px] text-[#8A3B2E]">{j.feeling}</p>
                  {j.highlights && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {j.highlights.map((h) => (
                        <span key={h} className="px-2 py-1 rounded-full text-[12px] leading-[1.25] font-semibold" style={{ backgroundColor: '#FBEED3', color: '#6B3A14', border: '1px solid #E8C9A8' }}>{h}</span>
                      ))}
                    </div>
                  )}

                  <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-bold text-[#4A0E16] mt-7">
                    YOUR STORY <span className="h-px flex-1 bg-[#F0DFC4]" />
                  </p>
                  <div className="mt-4 space-y-4">
                    {j.story.map((s) => (
                      <div key={s.time} className="flex gap-4">
                        <StoryIcon time={s.time} />
                        <div>
                          <p className="font-serif text-[16px] text-[#4A0E16] leading-tight">{s.time}</p>
                          <p className="text-[13.5px] leading-relaxed text-[#6B554B] mt-0.5">{s.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6B554B] border-t border-[#F0DFC4] mt-7 pt-4">
                      <span className="inline-flex items-center gap-1.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4 text-[#C96A24]" aria-hidden="true"><path d="M3 18v-7M3 14h18v4M3 16h18M6 14v-2.5A1.5 1.5 0 0 1 7.5 10h5A1.5 1.5 0 0 1 14 11.5V14" strokeLinecap="round" /></svg>
                        {j.stay}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4 text-[#C96A24]" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S13.9 16 14.5 19M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 14.8c1.5.6 2.4 1.9 2.7 4.2" strokeLinecap="round" /></svg>
                        {j.group}
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4 text-[#C96A24]" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></svg>
                        {j.place}
                      </span>
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mt-5">
                      <Link href={`/itinerary/${j.slug}`} className="w-full sm:w-auto flex-1 inline-flex justify-center items-center gap-3 bg-[#6B0F1A] hover:bg-[#560B14] transition text-white px-6 py-3.5 rounded-full font-semibold text-[15px]">
                        View Journey <span aria-hidden="true">→</span>
                      </Link>
                      <Link href={`/itinerary/${j.slug}`} className="text-[14px] font-medium underline underline-offset-4 decoration-[#C96A24] hover:text-[#6B0F1A] whitespace-nowrap text-center sm:text-left py-1 sm:py-0">
                        View itinerary
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
            <Reveal delay={350} className="h-full">
            <Link href="/contact" className="group h-full flex flex-col justify-center rounded-[24px] shadow-[0_14px_40px_rgba(107,15,26,0.10)] overflow-hidden hover:shadow-[0_22px_55px_rgba(107,15,26,0.17)] hover:-translate-y-1 transition duration-300 p-6 text-white" style={{ backgroundColor: '#0B3D2E' }}>
              <p className="tracking-[0.25em] text-[12px] font-semibold" style={{ color: '#C9A24B' }}>CAN&apos;T DECIDE?</p>
              <h3 className="font-serif text-[28px] sm:text-[32px] leading-snug mt-3">Talk to a local expert</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/85">Tell us your dates and your pace — we will match you with the journey that fits, or craft one around you.</p>
              <div className="mt-5 pt-5" style={{ borderTop: '1px solid rgba(201,162,75,0.35)' }}>
                <p className="tracking-[0.25em] text-[12px] font-semibold" style={{ color: '#C9A24B' }}>WHAT HAPPENS NEXT</p>
                <ol className="mt-4 space-y-3">
                  <li className="flex gap-3">
                    <span className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[13px] font-bold" style={{ backgroundColor: '#C9A24B', color: '#0B3D2E' }}>1</span>
                    <p className="text-[14px] leading-relaxed text-white/85"><span className="font-semibold text-white">Tell us your dates.</span> Pick your dates and your pace.</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[13px] font-bold" style={{ backgroundColor: '#C9A24B', color: '#0B3D2E' }}>2</span>
                    <p className="text-[14px] leading-relaxed text-white/85"><span className="font-semibold text-white">We craft your plan.</span> A day-by-day plan, made around you.</p>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[13px] font-bold" style={{ backgroundColor: '#C9A24B', color: '#0B3D2E' }}>3</span>
                    <p className="text-[14px] leading-relaxed text-white/85"><span className="font-semibold text-white">Travel, we handle the rest.</span> Guides, boats, stays and the aarti, all sorted.</p>
                  </li>
                </ol>
              </div>
              <span className="mt-5 inline-flex min-h-[48px] w-fit items-center gap-2 rounded-full px-6 py-3 font-semibold text-[15px]" style={{ backgroundColor: '#C9A24B', color: '#0B3D2E' }}>Plan My Trip <span aria-hidden="true">→</span></span>
            </Link>
            </Reveal>
          </div>
        )}
      </section>
      </Reveal>

      <Reveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pb-12">
        <div className="bg-[#FFF3DF] border border-[#F0DFC4] rounded-[20px] px-5 sm:px-7 py-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBottom.map((t, i) => (
            <div key={t.title} className={`flex gap-4 ${i > 0 ? 'lg:border-l lg:border-[#E8C9A8] lg:pl-6' : ''}`}>
              <span className="text-[#C96A24] shrink-0 pt-0.5">
                {i === 0 && <Lotus className="w-10 h-7" />}
                {i === 1 && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" strokeLinejoin="round" /><path d="m9 12 2 2 4-4" strokeLinecap="round" /></svg>
                )}
                {i === 2 && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13.2 3 9.6 3 6.9 5 5 7.5 5c1.8 0 3.5 1 4.5 2.6C13 6 14.7 5 16.5 5 19 5 21 6.9 21 9.6c0 3.6-3 6.9-9 10.9Z" strokeLinejoin="round" /></svg>
                )}
                {i === 3 && (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8" aria-hidden="true"><path d="M5 19C5 11 11 5 20 4c0 9-6 15-14 15M5 19c3-6 7-10 12-12" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </span>
              <span>
                <span className="block font-serif text-[17px] text-[#4A0E16]">{t.title}</span>
                <span className="block text-[13px] text-[#7A5F52] mt-0.5">{t.text}</span>
              </span>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="relative overflow-hidden bg-[#560B14] text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative z-10 px-4 sm:px-6 lg:pl-[max(2.5rem,calc((100vw_-_1280px)/2_+_2.5rem))] lg:pr-10 py-12 sm:py-14 lg:py-16 flex flex-col justify-center min-w-0">
            <p className="flex items-center gap-3 tracking-[0.35em] text-[12px] font-semibold text-[#F2C48D]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5" aria-hidden="true"><path d="M3 18c4-1 6-4 7-8 2 3 5 4 9 4-2 3-5 5-9 5-3 0-5 0-7-1Z" strokeLinejoin="round" /></svg>
              NOT SURE WHERE TO BEGIN?
            </p>
            <h2 className="font-serif text-[32px] sm:text-[36px] md:text-[46px] leading-[1.12] mt-4">
              Let the Ganga <span className="italic text-[#F09A4A]">guide you.</span>
            </h2>
            <p className="mt-4 text-white/85 leading-relaxed max-w-[480px]">
              Tell us your pace and interests — we’ll craft a journey that feels like yours.
            </p>
            <Link href="/contact" className="mt-7 inline-flex w-full sm:w-fit justify-center sm:justify-start text-center items-center gap-3 border border-[#F2C48D]/70 hover:bg-white/10 transition px-5 sm:px-7 py-3.5 rounded-full font-semibold text-[15px]">
              Talk to a Local Expert <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="relative min-h-[280px] lg:min-h-[340px]">
            <Image src="/images/contact-river.jpg" alt="A floating diya lamp on the Ganges at dusk" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#560B14] via-[#560B14]/25 to-transparent" />
            <div className="absolute bottom-5 right-4 sm:bottom-6 sm:right-8 text-center text-[#FBE3BC]">
              <Lotus className="w-16 h-10 mx-auto" />
              <p className="font-serif italic text-[15px] mt-1">Soul of Kashi • Journeys<br />with meaning</p>
            </div>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  )
}
