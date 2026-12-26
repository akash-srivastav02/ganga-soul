import Link from 'next/link'
import Image from 'next/image'
import { feelings } from '@/data/feelings'
import CountUp from '@/components/CountUp'
import Reveal from '@/components/Reveal'

const questions = [
  {
    q: 'I am not Hindu. Can I still visit the temples?',
    a: 'Of course. Faith here is an invitation, never a test. Your guide will explain what is happening, where to stand and when to slip off your shoes — and joining a ritual is always your choice, never expected.',
  },
  {
    q: 'How early does the sunrise boat start?',
    a: 'Early enough to be drifting on the silver water before first light touches the temples. The exact meeting time depends on the season, and we confirm it the evening before — then all you have to do is wake, wrap up warm, and come down to the river.',
  },
  {
    q: 'Can I take photographs on the ghats?',
    a: 'Usually, yes — Varanasi is endlessly photogenic. Just ask before close-ups of people praying or bathing, and never photograph cremations at Manikarnika Ghat, including from a boat. Some moments are meant to be felt, not captured.',
  },
]

const feelingIcons: Record<string, React.ReactNode> = {
  stillness: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" aria-hidden="true"><path d="M12 20c-4 0-7-2.5-8-6 2.5 0 4.5 1 6 2.5C9.5 13 10.5 9 12 6c1.5 3 2.5 7 2 10.5C15.5 15 17.5 14 20 14c-1 3.5-4 6-8 6Z" strokeLinejoin="round" /></svg>
  ),
  devotion: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" aria-hidden="true"><path d="M12 3c1.5 3 4 4.8 4 8a4 4 0 0 1-8 0c0-1.8.8-3 1.8-4.2C10.3 8 11 9 12 9.5 11.4 7 11.5 5 12 3Z" strokeLinejoin="round" /><path d="M5 19h14M7 21h10" strokeLinecap="round" /></svg>
  ),
  timelessness: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" strokeLinecap="round" /></svg>
  ),
  connection: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5S13.9 16 14.5 19M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 14.8c1.5.6 2.4 1.9 2.7 4.2" strokeLinecap="round" /></svg>
  ),
}

const packages = [
  { days: '2 Days · 1 Night', href: '/itinerary/kashi-discovery', title: 'Kashi Discovery', desc: 'The essentials of Kashi in two days — sunrise boat, Kashi Vishwanath and the evening aarti.', img: '/images/journey-2day.jpg', price: '$149 / person', tags: ['Sunrise Boat Ride', 'Ganga Aarti'] },
  { days: '3 Days · 2 Nights', href: '/itinerary/kashi-spiritual', title: 'Kashi Spiritual Experience', desc: 'Our signature spiritual journey — river, temples, old city and Sarnath.', img: '/images/ganga-aarti.jpg', price: '$179 / person', tags: ['Sunrise Boat Ride', 'Sarnath', 'Ganga Aarti'] },
  { days: '4 Days · 3 Nights', href: '/itinerary/sacred-kashi', title: 'Sacred Kashi', desc: 'Four days to go deeper — more temples, more river time, more of the old city.', img: '/images/journey-3day.jpg', price: '$229 / person', tags: ['Sarnath', 'Temple Walk'] },
  { days: '5 Days · 4 Nights', href: '/itinerary/kashi-sarnath', title: 'Kashi & Sarnath', desc: 'Kashi and Sarnath together — the Buddha’s first sermon and the sacred city.', img: '/images/sarnath.jpg', price: '$299 / person', tags: ['Sarnath', 'Yoga & Meditation'] },
  { days: '7 Days · 6 Nights', href: '/itinerary/complete-spiritual-journey', title: 'Complete Spiritual Journey', desc: 'The complete spiritual journey — a full week in Kashi and Sarnath.', img: '/images/preview-day2.jpg', price: '$449 / person', tags: ['Sunrise Boat Ride', 'Old City Walk', 'Banarasi Food'] },
]

export default function Home() {
  return (
    <div className="bg-[#FFF8EC] text-[#2A1410] max-w-full overflow-x-clip">
      <Reveal>
      <section className="relative min-h-[100svh] lg:min-h-[760px] overflow-hidden flex flex-col">
        <Image src="/images/hero-varanasi.jpg" alt="Boats and ancient ghats along the Ganges at sunrise in Varanasi" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0A06]/75 via-[#2A0A06]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0A06]/70 via-transparent to-[#2A0A06]/25" />

        <div className="relative flex-1 w-full min-w-0 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 sm:pt-32 lg:pt-36 pb-8 flex flex-col text-white">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-3 tracking-[0.18em] sm:tracking-[0.35em] text-[12px] font-medium text-white/90 max-w-full">
            <span className="h-px w-5 sm:w-8 shrink-0 bg-white/70" /> VARANASI <span className="text-[#F2A65A]">•</span> ALONG THE GANGES <span className="h-px w-5 sm:w-8 shrink-0 bg-white/70" />
          </p>
          <h1 className="font-serif italic font-medium text-[40px] min-[400px]:text-[46px] leading-[1.05] sm:text-[72px] lg:text-[92px] mt-5 drop-shadow-lg max-w-full break-words">
            Varanasi,<br /><span style={{ color: '#F09A4A' }}>felt</span> not just seen
          </h1>
          <div className="mt-4 flex items-center gap-3 text-[#F2C48D]" aria-hidden="true">
            <span className="h-px w-16 bg-[#F2C48D]/70" /><span className="text-lg leading-none">•</span><span className="h-px w-16 bg-[#F2C48D]/70" />
          </div>
          <p className="mt-4 max-w-[460px] text-[16px] md:text-[17px] leading-relaxed text-white/95">
            Ancient ghats, sacred mornings, and the soul of India — journey beyond the sights into the feeling of the eternal city.
          </p>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 mt-7 max-w-full">
            <Link href="/itinerary" className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-3 bg-[#C9A24B] hover:brightness-110 transition px-6 sm:px-7 py-3.5 rounded-full font-semibold text-[15px] text-[#0B3D2E] shadow-lg shadow-black/25 text-center">
              Explore Journeys <span aria-hidden="true">→</span>
            </Link>
            <a href="https://www.youtube.com/watch?v=lQWrxP3Ol-k" target="_blank" rel="noopener noreferrer" className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-3 border border-white/80 hover:bg-white/10 transition px-6 sm:px-7 py-3.5 rounded-full font-semibold text-[15px] backdrop-blur-sm text-center">
              Watch Our Films
            </a>
          </div>

          <div className="mt-auto pt-10 sm:pt-14 flex flex-col items-stretch gap-6 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-8 max-w-full min-w-0">
            <dl className="grid grid-cols-3 w-full sm:w-auto sm:flex divide-x divide-white/35 min-w-0">
              <div className="pr-3 sm:pr-6 md:pr-10 min-w-0">
                <dt className="sr-only">Years of living heritage</dt>
                <dd className="font-serif text-[25px] sm:text-[30px] md:text-[34px] leading-none whitespace-nowrap"><CountUp to={5000} suffix="+" /></dd>
                <dd className="text-[12px] md:text-[13px] text-white/85 mt-2 leading-snug">Years of Living<br />Heritage</dd>
              </div>
              <div className="px-3 sm:px-6 md:px-10 min-w-0">
                <dt className="sr-only">Ghats along the river</dt>
                <dd className="font-serif text-[25px] sm:text-[30px] md:text-[34px] leading-none whitespace-nowrap"><CountUp to={84} /></dd>
                <dd className="text-[12px] md:text-[13px] text-white/85 mt-2 leading-snug">Ghats<br />Along the River</dd>
              </div>
              <div className="pl-3 sm:pl-6 md:pl-10 min-w-0">
                <dt className="sr-only">One sacred river</dt>
                <dd className="font-serif text-[25px] sm:text-[30px] md:text-[34px] leading-none whitespace-nowrap">One</dd>
                <dd className="text-[12px] md:text-[13px] text-white/85 mt-2 leading-snug">Sacred River,<br />Infinite Stories</dd>
              </div>
            </dl>

            <Link href="/experience" className="group flex w-full sm:w-auto max-w-full min-w-0 min-h-[48px] items-center gap-3 sm:gap-4 rounded-2xl border border-white/40 bg-white/15 backdrop-blur-md px-3 sm:px-4 py-3 pr-4 sm:pr-5 shadow-xl hover:bg-white/25 transition">
              <span className="relative w-[60px] h-[48px] sm:w-[72px] sm:h-[54px] rounded-xl overflow-hidden shrink-0">
                <Image src="/images/ganga-aarti.jpg" alt="Evening Ganga Aarti at Dashashwamedh Ghat" fill className="object-cover" />
              </span>
              <span>
                <span className="block text-[13px] text-white/85">Next Aarti at</span>
                <span className="block font-serif text-[16px] sm:text-[17px] leading-tight break-words">Dashashwamedh Ghat</span>
                <span className="block text-[12px] text-white/80 mt-0.5">7:00 PM</span>
              </span>
              <span className="text-[#F2A65A] group-hover:translate-x-1 transition" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="absolute right-5 top-1/2 hidden lg:flex flex-col items-center gap-3 text-white/80" aria-hidden="true">
          <span className="[writing-mode:vertical-rl] tracking-[0.35em] text-[12px]">SCROLL</span>
          <span className="w-px h-16 bg-white/50" /><span className="text-xs">↓</span>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 lg:py-16 min-w-0">
        <div className="min-w-0 max-w-full">
          <p className="flex flex-wrap items-center gap-2 sm:gap-3 tracking-[0.25em] sm:tracking-[0.35em] text-[12px] font-semibold text-[#C96A24]"><span className="h-px w-5 sm:w-7 bg-[#C96A24]" /> THE FEELING <span className="h-px w-5 sm:w-7 bg-[#C96A24]" /></p>
          <h2 className="font-serif text-[34px] sm:text-[40px] md:text-[52px] leading-[1.08] mt-3 text-[#4A0E16] break-words">What you will <span className="italic text-[#E8762D]">feel</span></h2>
        </div>
        <p className="max-w-[640px] text-[15px] leading-relaxed text-[#5C463C] mt-4">
          Varanasi is not a place you simply visit. It is a place you carry within you — in quiet moments, in prayer, in wonder.
        </p>
        <div className="mt-4">
          <Link href="/experience" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#6B0F1A] text-[15px] hover:text-[#E8762D] transition shrink-0">View All Experiences <span aria-hidden="true">→</span></Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-5 sm:gap-6 mt-8 sm:mt-10 min-w-0">
          {feelings.map((c, i) => (
            <Reveal key={c.slug} delay={Math.min(i * 70, 350)} className="h-full">
            <Link href={`/feelings/${c.slug}`} className="group h-full flex flex-col bg-white rounded-[20px] shadow-[0_10px_35px_rgba(107,15,26,0.08)] overflow-hidden hover:shadow-[0_18px_45px_rgba(107,15,26,0.16)] hover:-translate-y-1 transition duration-300">
              <div className="relative h-[168px] shrink-0 overflow-hidden">
                <Image src={c.image} alt={c.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div className="relative px-5 sm:px-6 pb-6 min-w-0 flex flex-col flex-1">
                <span className="absolute -top-7 left-6 w-14 h-14 rounded-full bg-[#FBEED3] border-4 border-white text-[#B45A1B] flex items-center justify-center shadow">
                  {feelingIcons[c.slug]}
                </span>
                <h3 className="font-serif text-[24px] text-[#4A0E16] pt-10">{c.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6B554B]">{c.desc}</p>
                <span className="mt-auto pt-3 flex justify-end text-[#C96A24] group-hover:translate-x-1 transition" aria-hidden="true">→</span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="bg-gradient-to-b from-[#FFF3DF] to-[#FFF8EC] border-y border-[#F0DFC4]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 lg:py-16 min-w-0">
          <div className="min-w-0 max-w-full">
            <p className="flex flex-wrap items-center gap-2 sm:gap-3 tracking-[0.25em] sm:tracking-[0.35em] text-[12px] font-semibold text-[#C96A24]">TOUR PACKAGES <span className="h-px w-5 sm:w-7 bg-[#C96A24]" /></p>
            <h2 className="font-serif text-[32px] sm:text-[38px] md:text-[48px] leading-[1.1] mt-3 text-[#4A0E16] break-words">Choose your <span className="text-[#E8762D]">spiritual journey</span></h2>
          </div>
          <p className="max-w-[640px] text-[15px] leading-relaxed text-[#5C463C] mt-4">
            Five priced packages, from two days to a full week — each one built around the sunrise boat ride, Kashi Vishwanath, the evening Ganga Aarti and Sarnath.
          </p>
          <div className="mt-4">
            <Link href="/itinerary" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#6B0F1A] text-[15px] hover:text-[#E8762D] transition shrink-0">View All Journeys <span aria-hidden="true">→</span></Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-10 min-w-0">
            {packages.map((p, i) => (
              <Reveal key={p.href} delay={Math.min(i * 70, 350)} className="h-full">
              <Link href={p.href} className="group h-full flex flex-col bg-white rounded-[20px] shadow-[0_10px_35px_rgba(107,15,26,0.08)] overflow-hidden hover:shadow-[0_18px_45px_rgba(107,15,26,0.16)] hover:-translate-y-1 transition duration-300">
                <div className="relative h-[280px] shrink-0 overflow-hidden">
                  <Image src={p.img} alt={p.title} fill className="object-cover group-hover:scale-105 transition duration-700" style={{ objectPosition: p.img === '/images/sarnath.jpg' ? 'center 20%' : 'center' }} />
                  <span className="absolute top-4 left-4 bg-[#FFF3D9]/95 text-[#6B0F1A] px-3.5 py-1.5 rounded-full text-[12px] font-bold tracking-[0.18em]">{p.days}</span>
                  <span className="absolute top-4 right-4 bg-[#6B0F1A]/95 text-white px-3.5 py-1.5 rounded-full text-[12px] font-bold">From {p.price}</span>
                </div>
                <div className="p-5 sm:p-6 min-w-0 flex flex-col flex-1">
                  <h3 className="font-serif text-[22px] sm:text-[24px] leading-snug text-[#4A0E16] break-words">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6B554B]">{p.desc}</p>
                  <div className="flex items-center justify-between gap-2 mt-auto pt-4">
                    <div className="flex gap-1.5 sm:gap-2 flex-wrap min-w-0 flex-1">
                      {p.tags.map((t) => <span key={t} className="px-2 py-1 rounded-full text-[12px] leading-[1.25] whitespace-nowrap w-fit shrink-0" style={{ backgroundColor: '#FBEED3', color: '#6B3A14', border: '1px solid #E8C9A8' }}>{t}</span>)}
                    </div>
                    <span className="shrink-0 w-9 h-9 rounded-full border border-[#E8C9A8] text-[#C96A24] flex items-center justify-center group-hover:bg-[#E8762D] group-hover:text-white transition" aria-hidden="true">↗</span>
                  </div>
                </div>
              </Link>
              </Reveal>
            ))}
            <Reveal delay={350} className="h-full">
            <Link href="/contact" className="group h-full flex flex-col justify-center rounded-[20px] shadow-[0_10px_35px_rgba(107,15,26,0.08)] overflow-hidden hover:shadow-[0_18px_45px_rgba(107,15,26,0.16)] hover:-translate-y-1 transition duration-300 p-6 text-white" style={{ backgroundColor: '#0B3D2E' }}>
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
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14 min-w-0">
        <p className="tracking-[0.25em] sm:tracking-[0.35em] text-[12px] font-semibold text-[#C96A24]">BEFORE YOU BOOK</p>
        <div className="flex flex-wrap justify-between items-end gap-3 sm:gap-4 min-w-0">
          <h2 className="font-serif text-[30px] sm:text-[36px] md:text-[44px] leading-[1.1] mt-3 text-[#4A0E16] break-words min-w-0">Questions every <span className="italic text-[#E8762D]">traveller</span> asks us</h2>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center font-semibold text-[#6B0F1A] hover:text-[#E8762D] transition">Ask us something else →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-9 min-w-0">
          {questions.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(i * 70, 350)} className="h-full">
            <article className="bg-white h-full rounded-[20px] border border-[#F0DFC4] p-5 sm:p-7 shadow-[0_8px_30px_rgba(107,15,26,0.06)] min-w-0 flex flex-col">
              <h3 className="font-serif text-[22px] leading-snug text-[#4A0E16]">{item.q}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#6B554B] flex-1">{item.a}</p>
            </article>
            </Reveal>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="relative overflow-hidden bg-[#560B14] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-w-0">
          <div className="relative z-10 px-4 sm:px-6 lg:pl-[max(2.5rem,calc((100vw_-_1280px)/2_+_2.5rem))] lg:pr-10 py-12 sm:py-14 lg:py-16 flex flex-col justify-center min-w-0">
            <h2 className="font-serif text-[30px] sm:text-[34px] md:text-[42px] leading-[1.15] max-w-[520px] break-words">
              Your journey to the <span className="italic text-[#F09A4A]">soul of Varanasi</span> begins here.
            </h2>
            <p className="mt-4 text-white/85 leading-relaxed max-w-[460px]">
              Let us craft a journey that is personal, peaceful and unforgettable.
            </p>
            <Link href="/contact" className="mt-7 inline-flex w-full sm:w-fit min-h-[48px] items-center justify-center gap-3 bg-[#C9A24B] hover:brightness-110 transition px-6 sm:px-7 py-3.5 rounded-full font-semibold text-[15px] text-[#0B3D2E] text-center shadow-lg">
              Plan My Trip <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="relative min-h-[240px] sm:min-h-[280px] lg:min-h-[340px] min-w-0 max-w-full">
            <Image src="/images/home-cta.jpg" alt="Evening lamps and boats on the ghats of Varanasi" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#560B14] via-[#560B14]/25 to-transparent" />
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  )
}
