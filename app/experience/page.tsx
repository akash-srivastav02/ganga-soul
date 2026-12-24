import Link from 'next/link'
import Image from 'next/image'
import { experiences as exps } from '@/data/experiences'

export const metadata = {
  title: 'Spiritual Experiences | Soul of Kashi, Varanasi',
  description: 'Six spiritual experiences in Varanasi — sunrise boat ride, evening Ganga Aarti, Kashi Vishwanath Temple, yoga & meditation, old city walking tour and Banarasi food.'
}

const extra: Record<string, { subtitle: string; navLabel: string; navSub: string; thumb: string; inset: string; insetAlt: string; caption: string; linkLabel: string; icons: string[]; photo?: string; pos?: string }> = {
  'sunrise-boat-ride': {
    subtitle: 'Dawn & dusk journeys',
    navLabel: 'Sunrise Boat',
    navSub: 'Dawn on the river',
    photo: '/images/gallery-hero-ghats-dawn.jpg',
    thumb: '/images/ghat-sunrise.jpg',
    inset: '/images/evening-ghat.jpg',
    insetAlt: 'The ghats glowing at dusk',
    caption: 'Our boat at first light • Ganga Aarti is separate, after dark',
    linkLabel: 'Discover the sunrise boat ride',
    icons: ['sun', 'boat', 'leaf'],
  },
  'evening-ganga-aarti': {
    subtitle: 'Fire, bells & prayer',
    navLabel: 'Evening Aarti',
    navSub: 'Fire, bells & prayer',
    thumb: '/images/ganga-aarti.jpg',
    inset: '/images/home-devotion.jpg',
    insetAlt: 'Devotion at the ghats',
    caption: 'Fire aarti at Dashashwamedh Ghat',
    linkLabel: 'Experience the evening aarti',
    icons: ['flame', 'lotus', 'hands'],
  },
  'kashi-vishwanath-temple': {
    subtitle: 'Shiva, lord of Kashi',
    navLabel: 'Temple Visit',
    navSub: 'Shiva, lord of Kashi',
    thumb: '/images/kashi-vishwanath.jpg',
    pos: 'center bottom',
    inset: '/images/exp-temples.jpg',
    insetAlt: 'Temple visit in the old city',
    caption: 'Kashi Vishwanath Corridor, morning light',
    linkLabel: 'Visit the temple with care',
    icons: ['building', 'lotus', 'hands'],
  },
  'yoga-meditation': {
    subtitle: 'Dawn stillness on the ghats',
    navLabel: 'Yoga',
    navSub: 'Dawn stillness',
    thumb: '/images/assi-ghat.jpg',
    inset: '/images/home-stillness.jpg',
    insetAlt: 'Quiet morning on the ghats',
    caption: 'Morning yoga at Assi Ghat',
    linkLabel: 'Begin with stillness',
    icons: ['sun', 'leaf', 'heart'],
  },
  'old-city-walking-tour': {
    subtitle: 'Lanes, ghats & stories',
    navLabel: 'Old City Walk',
    navSub: 'Lanes & stories',
    thumb: '/images/old-city.jpg',
    pos: '30% center',
    inset: '/images/assi-ghat.jpg',
    insetAlt: 'Steps down to the river at Assi Ghat',
    caption: 'Bazaar lane near Vishwanath, morning light',
    linkLabel: 'Explore old city walks',
    icons: ['steps', 'building', 'clock'],
  },
  'banarasi-food-experience': {
    subtitle: 'Vegetarian home cooking',
    navLabel: 'Food Experience',
    navSub: 'Home cooking',
    thumb: '/images/food-lassi.jpg',
    inset: '/images/exp-table.jpg',
    insetAlt: 'A home thali in Varanasi',
    caption: 'A home thali in Assi — served with love',
    linkLabel: 'Taste Varanasi',
    icons: ['bowl', 'leaf', 'heart'],
  },
}

function Icon({ name }: { name: string }) {
  const common = 'h-6 w-6 shrink-0 text-[#E67E22]'
  const props = { className: common, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  switch (name) {
    case 'sun': return (<svg {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>)
    case 'boat': return (<svg {...props}><path d="M3 17h18l-2.2 3.2a2 2 0 0 1-1.7.8H6.9a2 2 0 0 1-1.7-.8L3 17Z" /><path d="M12 17V5M12 5l5 7h-5M12 8L8.5 12H12" /></svg>)
    case 'leaf': return (<svg {...props}><path d="M5 19C5 10 11 4 20 4c0 9-5 15-13 15" /><path d="M5 19c2-6 6-10 11-12" /></svg>)
    case 'steps': return (<svg {...props}><ellipse cx="8" cy="7" rx="2.4" ry="3.6" transform="rotate(-12 8 7)" /><ellipse cx="16" cy="16" rx="2.4" ry="3.6" transform="rotate(-12 16 16)" /></svg>)
    case 'building': return (<svg {...props}><path d="M4 21V9l8-6 8 6v12" /><path d="M9 21v-6a3 3 0 0 1 6 0v6M2 21h20" /></svg>)
    case 'clock': return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>)
    case 'flame': return (<svg {...props}><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-5 .5 1.2 1.2 2 2 2.5C10.6 7.8 11 5.2 12 3Z" /></svg>)
    case 'lotus': return (<svg {...props}><path d="M12 20c-4.5 0-8-2.8-9-7 2.8.2 5 1.2 6.5 3C9 13 9.8 9.5 12 6c2.2 3.5 3 7 2.5 10C16 14.2 18.2 13.2 21 13c-1 4.2-4.5 7-9 7Z" /></svg>)
    case 'hands': return (<svg {...props}><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10m0-5.5v-1a1.5 1.5 0 0 1 3 0V10m0-6a1.5 1.5 0 0 1 3 0v7c0 5-2.5 9-7 9S4 16.5 3 12.5L2.2 9A1.6 1.6 0 0 1 5 7.6L7 10" /></svg>)
    case 'bowl': return (<svg {...props}><path d="M3 12h18a9 9 0 0 1-18 0Z" /><path d="M8 8c0-1.5 1.5-1.5 1.5-3M13 8c0-1.5 1.5-1.5 1.5-3" /></svg>)
    case 'heart': return (<svg {...props}><path d="M12 20.5S3.5 15.5 3.5 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.8c0 5.7-8.5 10.7-8.5 10.7Z" /></svg>)
    case 'loom': return (<svg {...props}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 10h18M3 15h18M8 5v14M13 5v14M18 5v14" /></svg>)
    case 'users': return (<svg {...props}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.6.7 2.5 2.2 2.8 4.7" /></svg>)
    case 'gift': return (<svg {...props}><rect x="3.5" y="8" width="17" height="4" /><path d="M5.5 12v8.5h13V12M12 8v12.5M12 8s-4.5.2-4.5-2.3C7.5 3.4 12 4 12 8Zm0 0s4.5.2 4.5-2.3C16.5 3.4 12 4 12 8Z" /></svg>)
    default: return (<svg {...props}><circle cx="12" cy="12" r="8" /></svg>)
  }
}

function noOrphan(t: string) {
  const words = t.split(' ')
  if (words.length < 2) return t
  return words.slice(0, -2).join(' ') + (words.length > 2 ? ' ' : '') + words.slice(-2).join('\u00A0')
}

export default function Experience() {
  return (
    <div className="bg-[#FFF8E7] text-[#2b2118] overflow-x-clip">
      {/* Hero — image bleeds in from the right and melts into the cream */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/experience-hero.jpg" alt="Sunrise boat ride on the Ganga in Varanasi" fill priority sizes="100vw" className="object-cover object-[72%_center]" />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,231,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8E7 0%, rgba(255,248,231,0.75) 28%, rgba(255,248,231,0.35) 45%, rgba(255,248,231,0) 55%, rgba(255,248,231,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFF8E7] to-transparent" />
        </div>
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-4 py-12 sm:py-14 md:px-8">
          <div className="max-w-2xl min-w-0">
            <p className="text-[14px]">
              <Link href="/" className="hover:underline" style={{ color: '#0B3D2E' }}>Home</Link>
              <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
              <span className="font-medium" style={{ color: '#B98A2F' }}>Experience</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[11px] font-semibold text-[#B98A2F] mt-5">SPIRITUAL EXPERIENCES <span className="h-px w-10 bg-[#C9A24B]" /></p>
            <h1 className="font-serif mt-5" style={{ color: '#0B3D2E', fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>
              Varanasi is not seen.<br />
              <span className="italic" style={{ color: '#C9A24B' }}>It is experienced.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4a3a2c] md:text-lg">
              Six spiritual experiences — on the river at dawn, at the evening aarti, in the temples, on the ghats at sunrise, in the old city lanes and at the table.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a href="#exp-01" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3 text-[15px] font-semibold text-white text-center shadow-lg transition duration-300 hover:brightness-110">Explore the Experiences <span aria-hidden="true">↓</span></a>
              <a href="https://www.youtube.com/watch?v=lQWrxP3Ol-k" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center sm:justify-start gap-2 rounded-full border border-[#0B3D2E]/40 bg-white/70 px-5 sm:px-6 py-3 text-[15px] font-semibold text-[#0B3D2E] text-center backdrop-blur transition duration-300 hover:bg-white">
                Watch a Morning on the Ganga
              </a>
            </div>
          </div>
          <div className="mt-10 sm:mt-14 flex items-end justify-between gap-4">
            <p className="flex items-center gap-3 text-xs text-[#5e4a38] sm:text-sm">
              <span className="hidden h-px w-8 bg-[#c9a87c] sm:block" aria-hidden="true" />
              <span className="rounded bg-[#f3e3c3]/85 px-3 py-1.5 backdrop-blur">Sunrise boat ride • Dashashwamedh Ghat to Assi Ghat</span>
              <span className="hidden h-px w-16 bg-[#c9a87c] md:block" aria-hidden="true" />
            </p>
            <p className="hidden shrink-0 text-right text-xs leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] sm:block">
              Ganga at first light,<br />from our boat
            </p>
          </div>
        </div>
      </section>

      {/* Scroll cue */}
      <div className="mx-auto flex max-w-7xl justify-end px-4 pt-5 text-sm md:px-8">
        <a href="#exp-01" className="text-[#7a6753] transition hover:text-[#7B1E1E]">Scroll to explore <span className="text-[#E67E22]" aria-hidden="true">↓</span></a>
      </div>

      {/* Six-item jump nav */}
      <nav aria-label="Experiences" className="relative mx-auto max-w-7xl px-4 pt-5 md:px-8">
        <span className="pointer-events-none absolute right-4 top-5 bottom-3 z-10 w-14 lg:hidden" style={{ background: 'linear-gradient(to right, rgba(255,248,231,0), #FFF8E7 75%)' }} aria-hidden="true" />
        <span className="pointer-events-none absolute right-4 top-5 z-20 text-[12px] font-bold lg:hidden" style={{ color: '#D96C06' }} aria-hidden="true">Scroll →</span>
        <div className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible">
          {exps.map((e) => (
            <a key={e.slug} href={`#exp-${e.n}`} className="group flex min-w-[218px] snap-start items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-white/70 lg:min-w-0">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-[#e8dcc8] transition group-hover:ring-[#E67E22]">
                <Image src={extra[e.slug].thumb} alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-bold tracking-widest text-[#D96C06]">{e.n}</span>
                <span className="block font-serif text-[17px] leading-tight text-[#5e1414]">{extra[e.slug].navLabel}</span>
                <span className="block text-xs text-[#7a6753]">{extra[e.slug].navSub}</span>
              </span>
              <span className="ml-auto hidden h-px flex-1 bg-[#e0cda6] xl:block" aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>

      {/* Alternating experience sections */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 md:px-8 lg:space-y-16">
        {exps.map((e, i) => {
          const x = extra[e.slug]
          const imageRight = i % 2 === 0
          return (
            <section key={e.slug} id={`exp-${e.n}`} className="grid scroll-mt-28 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              <div className={`lg:col-span-5 ${imageRight ? '' : 'lg:order-2'}`}>
                <p className="flex items-center gap-2 text-xs font-bold tracking-[0.28em] text-[#D96C06]">
                  {e.n} — {e.tag}
                </p>
                <h2 className="mt-2 font-serif text-[32px] leading-tight sm:text-4xl text-[#5e1414] md:text-[44px] md:leading-tight">
                  <Link href={`/experience/${e.slug}`} className="transition hover:text-[#7B1E1E]">{noOrphan(e.title)}</Link>
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-[#4a3a2c]">{e.desc}</p>

                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {e.points.map((p, pi) => (
                    <li key={p} className="flex gap-2.5 sm:flex-col sm:gap-2">
                      <Icon name={x.icons[pi]} />
                      <span className="text-[13px] leading-snug text-[#4a3a2c]">{p}</span>
                    </li>
                  ))}
                </ul>

                <details className="group mt-6 border-t border-[#e8dcc8] pt-4">
                  <summary className="cursor-pointer list-none text-sm font-bold text-[#7B1E1E] marker:hidden [&::-webkit-details-marker]:hidden">
                    The story, what to expect &amp; good to know{' '}
                    <span className="inline-block text-[#E67E22] transition group-open:rotate-180" aria-hidden="true">↓</span>
                  </summary>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#4a3a2c]">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#5e1414]">The story behind it</h3>
                      <p className="mt-1">{e.story}</p>
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#5e1414]">What to expect</h3>
                      <p className="mt-1">{e.expect}</p>
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#5e1414]">Good to know</h3>
                      <p className="mt-1">{e.etiquette}</p>
                    </div>
                  </div>
                </details>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2">
                  <Link href={`/experience/${e.slug}`} className="font-bold text-[#7B1E1E] underline decoration-[#E67E22] decoration-2 underline-offset-4 transition hover:text-[#D96C06]">
                    {x.linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                  <span className="text-xs font-bold tracking-wide text-[#7a6753]">{e.best} • {e.duration}</span>
                </div>
              </div>

              <div className={`relative lg:col-span-7 ${imageRight ? '' : 'lg:order-1'}`}>
                <Link href={`/experience/${e.slug}`} aria-label={`${e.title} — read more`} className="group relative block h-72 overflow-hidden rounded-xl shadow-md sm:h-96 lg:h-[420px]">
                  <Image src={x.photo ?? e.image} alt={e.title} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" style={{ objectPosition: x.pos ?? 'center' }} />
                  <span className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent" aria-hidden="true" />
                  <span className={`absolute bottom-4 z-10 max-w-[calc(100%-2rem)] text-xs leading-snug text-white drop-shadow sm:max-w-[calc(73%-2.75rem)] sm:text-sm ${imageRight ? 'left-4' : 'left-4 sm:left-auto sm:right-4 sm:text-right'}`}>{x.caption}</span>
                </Link>
                <Link href={`/experience/${e.slug}`} aria-label={`${e.title} — read more`} className={`absolute bottom-4 z-20 hidden w-[27%] overflow-hidden rounded-lg border-4 border-[#FFF8E7] shadow-lg transition hover:-translate-y-0.5 sm:block ${imageRight ? 'right-4' : 'left-4'}`}>
                  <span className="relative block aspect-[4/3]">
                    <Image src={x.inset} alt={x.insetAlt} fill sizes="220px" className="object-cover" />
                  </span>
                </Link>
              </div>
            </section>
          )
        })}
      </div>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-[#6d1616] text-white">
        <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-7 px-4 py-12 md:px-8">
          <div className="max-w-2xl min-w-0">
            <h2 className="font-serif text-[28px] leading-tight sm:text-3xl md:text-4xl">Let the river set the pace of your&nbsp;journey.</h2>
            <p className="mt-3 leading-relaxed text-[#f3e3c3]">
              Tell us how you travel, and we will shape the experiences around you — slowly, personally, and with care.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="rounded-full bg-[#E67E22] px-7 py-3.5 text-sm font-bold text-white text-center transition hover:bg-[#D96C06]">Plan Your Journey <span aria-hidden="true">→</span></Link>
            <Link href="/contact" className="rounded-full border border-white/60 px-7 py-3.5 text-sm font-bold text-white text-center transition hover:border-white hover:bg-white/10">Talk to a Local Host</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
