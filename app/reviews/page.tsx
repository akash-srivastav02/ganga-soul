import Image from 'next/image'
import Link from 'next/link'
import RatingSummary from './RatingSummary'

export const metadata = {
  title: 'Guest Reviews | Soul of Kashi, Varanasi',
  description: 'Real stories from travellers who journeyed along the Ganges with Soul of Kashi — sunrise boats, evening aarti, temples and old city walks.',
}

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const GOLD_DARK = '#B98A2F'
const CREAM = '#FFF8EC'
const CARD = '#FFFDF7'
const INK = '#2B2118'
const BODY = '#5C4A38'
const MUTED = '#7A6A58'
const LINE = '#EFE3C8'

const reviews = [
  { initials: 'SM', name: 'Sarah Mitchell', country: 'Australia', date: 'March 2025', tour: 'DAWN AARTI & GANGES', quote: 'A sunrise boat ride on the Ganges changed me forever. Our guide, Rajesh, shared stories with such depth and warmth — it felt sacred, not just a tour.' },
  { initials: 'JW', name: 'James Whitmore', country: 'United States', date: 'February 2025', tour: 'PRIVATE KASHI HERITAGE WALK', quote: 'Impeccable organisation, deep insight and soulful moments at every ghat. The private blessing at Dashashwamedh was an experience we will cherish for life.' },
  { initials: 'AS', name: 'Ananya Sharma', country: 'India', date: 'January 2025', tour: 'ETERNAL KASHI — 3 DAY JOURNEY', quote: 'As an Indian living abroad, returning with Soul of Kashi felt like coming home. Beautifully curated, respectful and truly personal from start to finish.' },
  { initials: 'CD', name: 'Claire & Thomas Dubois', country: 'France', date: 'December 2024', tour: 'SACRED GANGES & EVENING AARTI', quote: 'From the early morning aarti to the evening boat, everything was serene and seamless. The team thought of every detail. Merci!' },
  { initials: 'KT', name: 'Kenji Tanaka', country: 'Japan', date: 'November 2024', tour: 'KASHI FOOD & CULTURE TRAIL', quote: "Calm, knowledgeable and never rushed. I learned so much about Kashi's history and philosophy. The food walk was a highlight." },
  { initials: 'ER', name: 'Elena Rossi', country: 'Italy', date: 'October 2024', tour: 'PRIVATE & LUXURY KASHI', quote: 'Luxury with heart. Our private boat, thoughtful guide and beautiful boutique stay made Varanasi unforgettable. We left inspired and grateful.' },
  { initials: 'YT', name: 'Yuki Tanaka', country: 'Japan', date: '', tour: 'SUNRISE BOAT & SARNATH', quote: 'The sunrise boat was silent, golden and unforgettable. Sarnath the next morning gave the whole journey a beautiful balance.' },
  { initials: 'PN', name: 'Priya Nair', country: 'India', date: '', tour: 'ETERNAL KASHI — 3 DAY JOURNEY', quote: 'No rushing, no commission shops, no checklist feeling. Just the river, the lanes, wonderful food and people who clearly love their city.' },
]

export default function Reviews() {
  return (
    <div className="overflow-x-clip" style={{ backgroundColor: CREAM, color: INK }}>
      {/* Responsive stacking for the rating summary: desktop is a 5-column row,
          below lg the blocks stack in one column. */}
      <style>{`@media (max-width: 1023px) { .rv-summary-grid { grid-template-columns: 1fr !important; } }`}</style>

      {/* HERO — blended like the Experience page */}
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/reviews-hero-sunrise-boat.jpg" alt="A wooden boat carrying travellers on the Ganges at sunrise, ghats glowing in the morning light" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.9) 30%, rgba(255,248,236,0.65) 50%, rgba(255,248,236,0.45) 70%, rgba(255,248,236,0.35) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <div className="relative mx-auto px-3 sm:px-5 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]" style={{ color: BODY }}>
              <Link href="/" className="hover:underline" style={{ color: GREEN }}>Home</Link>
              <span className="mx-2" style={{ color: MUTED }}>/</span>
              <span className="font-medium" style={{ color: GOLD_DARK }}>Guest Reviews</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: GOLD_DARK }}>TESTIMONIALS <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h1 className="font-serif mt-5" style={{ color: GREEN, fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>Guest <span className="italic" style={{ color: GOLD }}>Reviews</span></h1>
            <p className="mt-4 flex items-end gap-4" style={{ color: GREEN }}>
              <span className="font-serif leading-none" style={{ fontSize: 64 }}>5.0</span>
              <span className="pb-1">
                <span className="block text-[22px] tracking-[0.1em]" style={{ color: GOLD_DARK }}>★★★★★</span>
                <span className="block text-[14px] font-semibold" style={{ color: BODY }}>Rated by 2,400+ travellers</span>
              </span>
            </p>
            <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed" style={{ color: BODY }}>Real stories from journeys along the Ganges — sunrise boats, evening aarti, quiet temple mornings and walks through the old city, told by the travellers who lived them.</p>
            <div className="flex flex-col gap-3 mt-7 sm:flex-row sm:flex-wrap">
              <a href="#stories" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: GREEN }}>Read Traveller Stories <span aria-hidden="true">↓</span></a>
              <Link href="/contact" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 border transition duration-300 hover:bg-white px-6 py-3 rounded-full font-semibold text-[15px]" style={{ borderColor: 'rgba(11,61,46,0.4)', color: GREEN, backgroundColor: '#FFFDF7' }}>Share Your Experience <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* RATING SUMMARY — animated: numbers count up and bars grow when the
          strip scrolls into view (see RatingSummary.tsx). */}
      <RatingSummary />

      {/* TRAVELLER STORIES */}
      <section id="stories" className="mx-auto px-3 sm:px-5 pb-12 sm:pb-14" style={{ maxWidth: 1400 }}>
        <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>— TRAVELLER STORIES —</p>
        <h2 className="font-serif text-center mt-2" style={{ color: GREEN, fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>Loved by travellers <span className="italic" style={{ color: GOLD }}>from around the&nbsp;world</span></h2>
        <p className="text-center mt-3 text-sm" style={{ color: BODY }}>Every review is from a verified Soul of Kashi journey in Varanasi.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {reviews.map((r) => (
            <article key={r.name} className="group rounded-2xl border p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col" style={{ backgroundColor: CARD, borderColor: LINE }}>
              <div className="flex items-start gap-4">
                <span className="flex items-center justify-center w-14 h-14 shrink-0 rounded-full font-serif font-bold text-[18px] text-white" style={{ backgroundColor: GREEN }}>{r.initials}</span>
                <div className="min-w-0">
                  <h3 className="font-serif text-[19px] leading-snug" style={{ color: GREEN }}>{r.name}</h3>
                  <p className="text-[13px] mt-0.5" style={{ color: MUTED }}>{r.country} &nbsp;•&nbsp; <span style={{ color: GREEN }}>Verified Traveller</span></p>
                  <p className="text-[16px] tracking-[0.1em] mt-1" style={{ color: GOLD_DARK }}>★★★★★</p>
                </div>
                <span className="ml-auto font-serif leading-none" style={{ color: '#EFE3C8', fontSize: 44 }} aria-hidden="true">&rdquo;</span>
              </div>
              <p className="mt-4 text-[14.5px] leading-relaxed flex-1" style={{ color: BODY }}>&ldquo;{r.quote}&rdquo;</p>
              <p className="flex items-center justify-between gap-3 mt-5 pt-4 border-t text-[12px]" style={{ borderColor: LINE, color: MUTED }}><span className="font-semibold tracking-[0.12em]" style={{ color: GOLD_DARK }}>{r.tour}</span><span>{r.date}</span></p>
            </article>
          ))}
          <Link href="/contact" className="group rounded-2xl border p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-center" style={{ backgroundColor: GREEN, borderColor: GREEN }}>
            <p className="font-serif text-[24px] leading-snug" style={{ color: '#FFF8EC' }}>Travelled with us?</p>
            <p className="mt-3 text-[14.5px] leading-relaxed" style={{ color: 'rgba(255,248,236,0.85)' }}>Share your own story from the ghats — we would love to hear it.</p>
            <p className="mt-5 font-semibold text-[15px]" style={{ color: GOLD }}>Share Your Experience <span aria-hidden="true">→</span></p>
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
          <p className="font-serif text-[20px]" style={{ color: GREEN }}>Travelled with us? We would love to hear your story.</p>
          <Link href="/contact" className="inline-flex min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: GREEN }}>Share Your Experience <span aria-hidden="true">→</span></Link>
        </div>

      </section>
    </div>
  )
}
