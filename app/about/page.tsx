import Link from 'next/link'
import Image from 'next/image'
import { aboutValues, aboutPeople } from '@/data/aboutCards'
import type { ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  'local-guides': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>),
  'small-groups': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 15.2c2.8.2 5 1.8 5 4.8"/></svg>),
  'no-rushing': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M12 20c-4-2.5-7-5-7-9 2.5 0 5 1 7 3 2-2 4.5-3 7-3 0 4-3 6.5-7 9Z"/><path d="M12 14V6M9 9c0-2 1.3-3.5 3-4 1.7.5 3 2 3 4"/></svg>),
  'no-commission-shops': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15Zm0 0c3-6 7-10 12-12"/></svg>),
}

export default function About() {
  return (
    <div className="bg-[#FFF8E7] text-[#3A2418] overflow-x-clip">
      {/* Hero */}
      <section className="relative min-h-[380px] md:min-h-[430px] flex items-center text-[#FFF3D6] overflow-hidden">
        <Image src="/images/about-hero.jpg" alt="A boatman at sunrise on the Ganges in Varanasi" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-5 md:px-8 w-full pt-14 pb-20 sm:py-14 min-w-0">
          <p className="flex items-center gap-3 tracking-[0.18em] sm:tracking-[0.32em] text-[11px] md:text-xs font-semibold"><span className="w-6 sm:w-8 shrink-0 h-px bg-[#E67E22]" />ABOUT US&nbsp;&nbsp;—&nbsp;&nbsp;SINCE VARANASI</p>
          <h1 className="font-serif text-[40px] sm:text-5xl md:text-6xl leading-[1.05] mt-4">We grew up on<br /><span className="italic font-light">these ghats.</span></h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/90">Ganga Soul was born here — not in an office, but on wooden boats, temple steps and quiet lanes along the river we call home.</p>
          <a href="#our-story" className="inline-block mt-6 text-sm border-b border-[#E67E22] pb-1 hover:text-white">Discover our story&nbsp; ↓</a>
        </div>
        <p className="absolute bottom-5 right-4 sm:right-6 md:right-10 text-[11px] sm:text-xs text-white/90 border-l border-white/60 pl-3 leading-relaxed">Dawn on the Ganges,<br />near Dasaswamedh Ghat</p>
      </section>

      {/* Story */}
      <section id="our-story" className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-12 md:py-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center scroll-mt-24">
        <div>
          <p className="flex items-center gap-3 tracking-[0.22em] sm:tracking-[0.32em] text-[11px] font-bold text-[#E67E22]">OUR STORY<span className="w-8 sm:w-10 h-px bg-[#E67E22]/60" /></p>
          <h2 className="font-serif text-[32px] sm:text-4xl md:text-[44px] leading-[1.12] text-[#5E1414] mt-3">Slow travel, rooted in<br />the <span className="italic text-[#E67E22]">soul</span> of Varanasi.</h2>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#5A4636] max-w-xl">
            <p>We are not a tour company that visits Varanasi. We are sons and daughters of this city — boatmen, guides, teachers and hosts who have spent our lives on its ghats, in its galis and beside the river.</p>
            <p>We started Ganga Soul because we believe Varanasi cannot be rushed or reduced to a checklist. It is to be felt — in the first aarti lamp at dawn, in a conversation over chai, in the weave of a saree and the quiet of an old temple courtyard. Our journeys are small, unhurried and deeply personal, shaped by the people and places that made us.</p>
            <p>This is not sightseeing. This is coming home to a city that lives in us.</p>
          </div>
          <p className="font-serif italic text-2xl text-[#5E1414] mt-7">— The Ganga Soul Family</p>
          <p className="tracking-[0.28em] text-[10px] text-[#8A6D55] mt-1 ml-6">VARANASI • EST. ON THE RIVER</p>
        </div>
        <div className="relative mr-3 mb-8 lg:mb-6">
          <div className="absolute -top-3 -right-3 w-full h-full rounded-[28px] bg-[#F2B879]" aria-hidden="true" />
          <div className="relative h-[320px] sm:h-[380px] md:h-[440px] rounded-[28px] overflow-hidden">
            <Image src="/images/about-story.jpg" alt="A Ganga Soul guide smiling on the ghats of Varanasi" fill className="object-cover" />
            <p className="absolute bottom-4 right-4 sm:right-5 text-[11px] text-white border-l border-white/70 pl-2 leading-relaxed drop-shadow">Dawn on the Ganges,<br />near Dasaswamedh Ghat</p>
          </div>
          <figure className="absolute -bottom-8 left-0 sm:-left-2 md:-left-8 bg-[#FFFBF0] border border-[#EAD9BE] rounded-2xl shadow-lg px-4 sm:px-5 py-4 max-w-[min(280px,calc(100vw-2.5rem))]">
            <blockquote className="font-serif text-base sm:text-[17px] leading-snug text-[#5E1414]">“Varanasi is not a place you visit. It is a feeling you carry with you.”</blockquote>
            <figcaption className="tracking-[0.18em] text-[9px] text-[#8A6D55] mt-3 leading-relaxed">RAJESH MISHRA —<br />FOUNDER &amp; LEAD GUIDE, GANGA SOUL</figcaption>
          </figure>
        </div>
      </section>

      {/* Why */}
      <section className="bg-[#FDF1DC]/70 border-y border-[#F0DFC2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-12 md:py-14">
          <p className="flex items-center justify-center gap-2 sm:gap-3 tracking-[0.16em] sm:tracking-[0.32em] text-[11px] font-bold text-[#B45A12] text-center"><span className="w-5 sm:w-10 shrink-0 h-px bg-[#E67E22]/60" />WHY TRAVEL WITH GANGA SOUL<span className="w-5 sm:w-10 shrink-0 h-px bg-[#E67E22]/60" /></p>
          <h2 className="font-serif text-[28px] leading-tight sm:text-3xl md:text-4xl text-center mt-3 text-[#3A2418]">Travel the way Varanasi <span className="italic text-[#E67E22]">deserves</span> to be travelled.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9">
            {aboutValues.map((c) => (
              <Link key={c.slug} href={`/about/${c.slug}`} className="relative bg-white border border-[#EFE0C6] p-5 sm:p-6 pt-7 rounded-2xl shadow-sm text-center min-w-0 hover:shadow-xl hover:-translate-y-1 transition block group">
                <span className="mx-auto w-14 h-14 rounded-full bg-[#FBEED3] text-[#B45A12] flex items-center justify-center">{icons[c.slug]}</span>
                <h3 className="font-serif text-lg mt-4 group-hover:text-[#7B1E1E]">{c.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6B5543]">{c.desc}</p>
                <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#E67E22]" />
              </Link>
            ))}
          </div>

          <h2 className="font-serif text-2xl md:text-[28px] text-center mt-14">The people behind the feeling</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-6">
            {aboutPeople.map((c) => (
              <Link key={c.slug} href={`/about/${c.slug}`} className="bg-[#FFFBF0] border border-[#EFE0C6] rounded-2xl overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition block">
                <div className="relative h-44 overflow-hidden"><Image src={c.image} alt={c.title} fill className="object-cover group-hover:scale-105 transition duration-500" /></div>
                <div className="p-5 min-w-0"><p className="text-[10px] tracking-[0.18em] sm:tracking-[0.24em] font-bold text-[#B45A12]">{c.eyebrow}</p><h3 className="font-serif text-lg mt-1 group-hover:text-[#7B1E1E]">{c.title}</h3><p className="text-[13px] leading-relaxed text-[#6B5543] mt-1">{c.desc}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
