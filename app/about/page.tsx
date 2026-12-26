import Link from 'next/link'
import Image from 'next/image'
import { aboutValues } from '@/data/aboutCards'
import type { ReactNode } from 'react'
import Reveal from '@/components/Reveal'

const icons: Record<string, ReactNode> = {
  'local-guides': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>),
  'small-groups': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 15.2c2.8.2 5 1.8 5 4.8"/></svg>),
  'no-rushing': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M12 20c-4-2.5-7-5-7-9 2.5 0 5 1 7 3 2-2 4.5-3 7-3 0 4-3 6.5-7 9Z"/><path d="M12 14V6M9 9c0-2 1.3-3.5 3-4 1.7.5 3 2 3 4"/></svg>),
  'no-commission-shops': (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15Zm0 0c3-6 7-10 12-12"/></svg>),
}

export default function About() {
  return (
    <div className="bg-[#FFF8E7] text-[#3A2418] overflow-x-clip">
      <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8E7' }}>
        <div className="absolute inset-0">
          <Image src="/images/about-hero.jpg" alt="A boatman at sunrise on the Ganges in Varanasi" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,231,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8E7 0%, rgba(255,248,231,0.75) 28%, rgba(255,248,231,0.35) 45%, rgba(255,248,231,0) 55%, rgba(255,248,231,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8E7, transparent)' }} />
        </div>
        <div className="relative mx-auto px-4 sm:px-5 md:px-8 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]">
              <Link href="/" className="hover:underline" style={{ color: '#0B3D2E' }}>Home</Link>
              <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
              <span className="font-medium" style={{ color: '#B98A2F' }}>About</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: '#B98A2F' }}>ABOUT US — SINCE 2012 <span className="h-px w-10" style={{ backgroundColor: '#C9A24B' }} /></p>
            <h1 className="font-serif mt-5" style={{ color: '#0B3D2E', fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>We grew up on<br /><span className="italic" style={{ color: '#C9A24B' }}>these ghats.</span></h1>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: '#5C4A38' }}>Soul of Kashi was born here — not in an office, but on wooden boats, temple steps and quiet lanes along the river we call home.</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="#our-story" className="inline-flex min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: '#0B3D2E' }}>Discover our story <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 hidden sm:block backdrop-blur rounded-2xl px-5 py-3.5 shadow-lg" style={{ backgroundColor: 'rgba(255,255,255,0.9)', maxWidth: 260, zIndex: 10 }}>
          <p className="font-serif text-[17px] leading-snug" style={{ color: '#0B3D2E' }}>Dawn on the Ganges</p>
          <p className="text-[12px] mt-0.5" style={{ color: '#7A6A58' }}>near Dashashwamedh Ghat</p>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section id="our-story" className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-12 md:py-16 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center scroll-mt-24">
        <div>
          <p className="flex items-center gap-3 tracking-[0.22em] sm:tracking-[0.32em] text-[12px] font-bold text-[#E67E22]">OUR STORY<span className="w-8 sm:w-10 h-px bg-[#E67E22]/60" /></p>
          <h2 className="font-serif text-[32px] sm:text-4xl md:text-[44px] leading-[1.12] text-[#5E1414] mt-3">Slow travel, rooted in<br />the <span className="italic text-[#E67E22]">soul</span> of Varanasi.</h2>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#5A4636] max-w-xl">
            <p>We are not a tour company that visits Varanasi. We are sons and daughters of this city — boatmen, guides, teachers and hosts who have spent our lives on its ghats, in its galis and beside the river.</p>
            <p>We started Soul of Kashi because we believe Varanasi cannot be rushed or reduced to a checklist. It is to be felt — in the first aarti lamp at dawn, in a conversation over chai, in the weave of a saree and the quiet of an old temple courtyard. Our journeys are small, unhurried and deeply personal, shaped by the people and places that made us.</p>
            <p>This is not sightseeing. This is coming home to a city that lives in us.</p>
          </div>
          <p className="font-serif italic text-2xl text-[#5E1414] mt-7">— The Soul of Kashi Family</p>
          <p className="tracking-[0.28em] text-[12px] text-[#8A6D55] mt-1 ml-6">VARANASI • EST. 2012</p>
        </div>
        <div className="relative mr-3 mb-8 lg:mb-6">
          <div className="absolute -top-3 -right-3 w-full h-full rounded-[28px] bg-[#F2B879]" aria-hidden="true" />
          <div className="relative h-[320px] sm:h-[380px] md:h-[440px] rounded-[28px] overflow-hidden">
            <Image src="/images/about-story.jpg" alt="A Soul of Kashi guide smiling on the ghats of Varanasi" fill className="object-cover" />
            <p className="absolute bottom-4 right-4 sm:right-5 text-[12px] text-white border-l border-white/70 pl-2 leading-relaxed drop-shadow">Our guides, on the ground in Varanasi</p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="bg-[#FDF1DC]/70 border-y border-[#F0DFC2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-12 md:py-14">
          <p className="flex items-center justify-center gap-2 sm:gap-3 tracking-[0.16em] sm:tracking-[0.32em] text-[12px] font-bold text-[#B45A12] text-center"><span className="w-5 sm:w-10 shrink-0 h-px bg-[#E67E22]/60" />WHY TRAVEL WITH SOUL OF KASHI<span className="w-5 sm:w-10 shrink-0 h-px bg-[#E67E22]/60" /></p>
          <h2 className="font-serif text-[28px] leading-tight sm:text-3xl md:text-4xl text-center mt-3 text-[#3A2418]">Travel the way Varanasi <span className="italic text-[#E67E22]">deserves</span>.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9">
            {aboutValues.map((c, i) => (
              <Reveal key={c.slug} delay={Math.min(i * 70, 350)} className="h-full">
              <Link href={`/about/${c.slug}`} className="relative h-full bg-white border border-[#EFE0C6] p-5 sm:p-6 pt-7 rounded-2xl shadow-sm text-center min-w-0 hover:shadow-xl hover:-translate-y-1 transition block group">
                <span className="mx-auto w-14 h-14 rounded-full bg-[#FBEED3] text-[#B45A12] flex items-center justify-center">{icons[c.slug]}</span>
                <h3 className="font-serif text-lg mt-4 group-hover:text-[#7B1E1E]">{c.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#6B5543]" style={{ minHeight: 63 }}>{c.desc}</p>
                <span className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#E67E22]" />
              </Link>
              </Reveal>
            ))}
          </div>

        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-12 md:py-16">
        <p className="flex items-center justify-center gap-2 sm:gap-3 tracking-[0.16em] sm:tracking-[0.32em] text-[12px] font-bold text-[#B45A12] text-center"><span className="w-5 sm:w-10 shrink-0 h-px bg-[#E67E22]/60" />OUR LOCAL TEAM<span className="w-5 sm:w-10 shrink-0 h-px bg-[#E67E22]/60" /></p>
        <h2 className="font-serif text-[28px] leading-tight sm:text-3xl md:text-4xl text-center mt-3 text-[#3A2418]">The people who <span className="italic text-[#E67E22]">show you Kashi</span>.</h2>
        <p className="text-center text-[15px] leading-relaxed text-[#5A4636] mt-3 max-w-2xl mx-auto">The guides, boatmen and hosts behind every journey — all from Varanasi, all part of the family.</p>
        <div className="grid sm:grid-cols-3 gap-5 mt-9">
          <Reveal className="h-full">
          <div className="bg-white h-full border border-[#EFE0C6] p-5 sm:p-6 pt-7 rounded-2xl shadow-sm text-center min-w-0 hover:shadow-xl hover:-translate-y-1 transition">
            <span className="mx-auto w-14 h-14 rounded-full bg-[#FBEED3] text-[#B45A12] flex items-center justify-center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg></span>
            <h3 className="font-serif text-lg mt-4">Local Guides</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#6B5543]">Born and raised in Varanasi, our English-speaking guides know every lane, temple and story — and the people who keep them alive.</p>
          </div>
          </Reveal>
          <Reveal delay={70} className="h-full">
          <div className="bg-white h-full border border-[#EFE0C6] p-5 sm:p-6 pt-7 rounded-2xl shadow-sm text-center min-w-0 hover:shadow-xl hover:-translate-y-1 transition">
            <span className="mx-auto w-14 h-14 rounded-full bg-[#FBEED3] text-[#B45A12] flex items-center justify-center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M12 15V4"/><path d="M12 4l6 9H6l6-9Z"/><path d="M3 18h18l-1.6 3H4.6L3 18Z"/></svg></span>
            <h3 className="font-serif text-lg mt-4">Boatmen of the Ganges</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#6B5543]">The boatmen who have rowed this river all their lives, and know where the sunrise looks best each morning.</p>
          </div>
          </Reveal>
          <Reveal delay={140} className="h-full">
          <div className="bg-white h-full border border-[#EFE0C6] p-5 sm:p-6 pt-7 rounded-2xl shadow-sm text-center min-w-0 hover:shadow-xl hover:-translate-y-1 transition">
            <span className="mx-auto w-14 h-14 rounded-full bg-[#FBEED3] text-[#B45A12] flex items-center justify-center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg></span>
            <h3 className="font-serif text-lg mt-4">Hosts &amp; Home Cooks</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#6B5543]">Families across the old city who open their homes for chai, meals and the Varanasi no visitor usually sees.</p>
          </div>
          </Reveal>
        </div>
      </section>
      </Reveal>
    </div>
  )
}
