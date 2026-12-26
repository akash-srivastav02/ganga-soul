import Image from 'next/image'
import Link from 'next/link'
import NewsletterForm from './NewsletterForm'
import Reveal from '@/components/Reveal'

export const metadata = {
  title: 'Travel Blog | Soul of Kashi, Varanasi',
  description: 'Stories, rituals and travel notes from Kashi — the evening aarti, sunrise boat rides, temples, silk weavers, food and yoga on the ghats.',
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

type Post = {
  image: string
  alt: string
  category: string
  title: string
  summary: string
  date: string
  read: string
  href?: string
  pos?: string
}

const posts: Post[] = [
  { image: '/images/boat-ride.jpg', alt: 'A wooden boat on the Ganges at sunrise', category: 'GUIDES', title: 'A Sunrise Boat Ride: Seeing Varanasi Wake Up', summary: 'Glide past ghats and temples as lamps fade and the first light touches the water — a quiet, unhurried way to arrive.', date: '8 November 2024', read: '5 min read', href: '/experience/sunrise-boat-ride', pos: 'center 25%' },
  { image: '/images/kashi-vishwanath.jpg', alt: 'The golden spire of Kashi Vishwanath Temple', category: 'PLACES', title: "Kashi Vishwanath Temple: A First-Time Visitor's Guide", summary: 'Shiva as Vishwanath, Lord of the Universe — with clear guidance on dress, queues and darshan.', date: '28 October 2024', read: '7 min read', href: '/experience/kashi-vishwanath-temple' },
  { image: '/images/silk-weaving.jpg', alt: 'Hands weaving Banarasi silk on a loom', category: 'CULTURE & CRAFT', title: 'Woven Stories: Inside the World of Banarasi Silk Weavers', summary: 'How Banarasi silk is woven by hand, loom by loom, in the workshops of the old city.', date: '18 October 2024', read: '6 min read' },
  { image: '/images/home-timeless.jpg', alt: 'The timeless ghats of Varanasi', category: 'TRAVEL TIPS', title: 'Best Time to Visit Varanasi: Month by Month', summary: 'When to come for cool mornings, clear skies and the festivals that fill the ghats.', date: '5 October 2024', read: '8 min read' },
  { image: '/images/exp-table.jpg', alt: 'A vegetarian home thali in Varanasi', category: 'FOOD & FLAVOURS', title: 'A Vegetarian Food Guide to Old Kashi', summary: 'In Varanasi, food is simple, sattvic and deeply seasonal — flavours, stories and rituals behind every plate.', date: '22 September 2024', read: '5 min read', href: '/experience/banarasi-food-experience' },
  { image: '/images/assi-ghat.jpg', alt: 'Steps down to the river at Assi Ghat', category: 'WELLNESS', title: 'Yoga on the Ghats: Morning Practice by the River', summary: 'Start the day in stillness — yoga and meditation on the ghats at dawn, as the city wakes and the river turns gold.', date: '10 September 2024', read: '4 min read', href: '/experience/yoga-meditation' },
  { image: '/images/sarnath.jpg', alt: 'The Dhamek Stupa at Sarnath', category: 'PLACES', title: 'Sarnath: Where the Buddha First Taught', summary: 'A quiet morning among stupas and deer park — the place where the Buddha gave his first sermon, ten kilometres from Varanasi.', date: '28 August 2024', read: '6 min read', href: '/places/sarnath-dhamek-stupa' },
  { image: '/images/ramnagar-fort.jpg', alt: 'Ramnagar Fort across the Ganges', category: 'PLACES', title: 'Ramnagar Fort: Across the River from the Ghats', summary: 'The old royal fort on the eastern bank — a slower, quieter afternoon across the Ganga, with its museum and river views.', date: '14 August 2024', read: '5 min read', href: '/places/ramnagar-fort' },
]

export default function Blog() {
  return (
    <div className="overflow-x-clip" style={{ backgroundColor: CREAM, color: INK }}>
      <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/blog-hero-old-city.jpg" alt="The old city's lanes, alive at dusk in Varanasi" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.9) 30%, rgba(255,248,236,0.65) 50%, rgba(255,248,236,0.45) 70%, rgba(255,248,236,0.35) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <div className="relative mx-auto px-3 sm:px-5 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]" style={{ color: BODY }}>
              <Link href="/" className="hover:underline" style={{ color: GREEN }}>Home</Link>
              <span className="mx-2" style={{ color: MUTED }}>/</span>
              <span className="font-medium" style={{ color: GOLD_DARK }}>Travel Blog</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: GOLD_DARK }}>STORIES FROM KASHI <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h1 className="font-serif mt-5" style={{ color: GREEN, fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>Travel <span className="italic" style={{ color: GOLD }}>Blog</span></h1>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: BODY }}>Stories, rituals and travel notes from Kashi — what the aarti feels like from a boat, how to visit the temples with ease, and the small details that make a journey here stay with you.</p>
            <div className="flex flex-col gap-3 mt-7 sm:flex-row sm:flex-wrap">
              <Link href="/itinerary" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 transition duration-300 hover:brightness-110 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg" style={{ backgroundColor: GREEN }}>Explore Journeys <span aria-hidden="true">→</span></Link>
              <Link href="/experience/evening-ganga-aarti" className="inline-flex w-full justify-center sm:w-auto min-h-[48px] items-center gap-2 border transition duration-300 hover:bg-white px-6 py-3 rounded-full font-semibold text-[15px]" style={{ borderColor: 'rgba(11,61,46,0.4)', color: GREEN, backgroundColor: '#FFFDF7' }}>Read the Featured Story</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-6 hidden sm:block backdrop-blur rounded-2xl px-5 py-3.5 shadow-lg" style={{ backgroundColor: 'rgba(255,255,255,0.9)', maxWidth: 260, zIndex: 10 }}>
          <p className="font-serif text-[17px] leading-snug" style={{ color: GREEN }}>Golden hour in the old city</p>
          <p className="text-[12px] mt-0.5" style={{ color: MUTED }}>Varanasi, at dusk</p>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 pt-12 sm:pt-14" style={{ maxWidth: 1400 }}>
        <article className="group grid lg:grid-cols-2 overflow-hidden rounded-2xl border shadow-lg transition duration-300 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>
          <div className="relative overflow-hidden" style={{ minHeight: 320 }}>
            <Image src="/images/ganga-aarti.jpg" alt="The evening Ganga Aarti at Dashashwamedh Ghat" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute top-4 left-4 text-[12px] font-bold tracking-[0.14em] px-3 py-1.5 rounded-full" style={{ backgroundColor: GREEN, color: '#FFF8EC' }}>FEATURED STORY</span>
          </div>
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <p className="tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>RITUALS &amp; CEREMONIES</p>
            <h2 className="font-serif mt-3" style={{ color: GREEN, fontSize: 'clamp(26px, 2.6vw, 36px)', lineHeight: 1.15 }}>The Evening Aarti: What to Expect at Dashashwamedh Ghat</h2>
            <p className="mt-4 text-[15px] leading-relaxed" style={{ color: BODY }}>As dusk settles over the Ganga, fire, chant and bells transform the ghat into a living prayer. Here is how to experience the Aarti with reverence, comfort and a little local wisdom.</p>
            <p className="mt-4 text-[13px]" style={{ color: MUTED }}>12 November 2024 &nbsp;•&nbsp; 6 min read</p>
            <div className="mt-6">
              <Link href="/experience/evening-ganga-aarti" className="inline-flex min-h-[48px] items-center gap-2 border transition duration-300 hover:bg-white px-6 py-3 rounded-full font-semibold text-[15px]" style={{ borderColor: 'rgba(11,61,46,0.4)', color: GREEN }}>Read the Story <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </article>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 pt-12 sm:pt-14 pb-8 sm:pb-10" style={{ maxWidth: 1400 }}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>LATEST FROM THE BLOG</p>
            <h2 className="font-serif mt-2" style={{ color: GREEN, fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>Stories from&nbsp;<span className="italic" style={{ color: GOLD }}>Kashi</span></h2>
            <p className="mt-3 max-w-[560px] text-sm leading-relaxed" style={{ color: BODY }}>Short, practical notes from our guides and hosts — written after real mornings on the river and real evenings at the aarti, so you arrive knowing what to expect.</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {posts.map((p, i) => {
            const body = (
              <>
                <div className="relative overflow-hidden" style={{ height: 200 }}>
                  <Image src={p.image} alt={p.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" style={{ objectPosition: p.pos || '50% 50%' }} />
                </div>
                <div className="p-5">
                  <p className="tracking-[0.2em] text-[12px] font-bold" style={{ color: GOLD_DARK }}>{p.category}</p>
                  <h3 className="font-serif text-[19px] leading-snug mt-2" style={{ color: GREEN, minHeight: 52 }}>{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed" style={{ color: BODY }}>{p.summary}</p>
                  <p className="flex items-center justify-between gap-3 mt-3 text-[12.5px]" style={{ color: MUTED }}><span>{p.date} &nbsp;•&nbsp; {p.read}</span>{p.href && (<span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full border" style={{ borderColor: LINE, color: GOLD_DARK }} aria-hidden="true">→</span>)}</p>
                </div>
              </>
            )
            return p.href ? (
              <Reveal key={p.title} delay={Math.min(i * 70, 350)} className="h-full">
              <Link href={p.href} className="group h-full block overflow-hidden rounded-2xl border shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>{body}</Link>
              </Reveal>
            ) : (
              <Reveal key={p.title} delay={Math.min(i * 70, 350)} className="h-full">
              <article className="group h-full overflow-hidden rounded-2xl border shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>{body}</article>
              </Reveal>
            )
          })}
          <Reveal delay={350} className="h-full">
          <Link href="/contact" className="group h-full overflow-hidden rounded-2xl border shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-center p-6" style={{ backgroundColor: GREEN, borderColor: GREEN }}>
            <p className="font-serif text-[24px] leading-snug" style={{ color: '#FFF8EC' }}>Not sure where to begin?</p>
            <p className="mt-3 text-[14px] leading-relaxed" style={{ color: 'rgba(255,248,236,0.85)' }}>Tell us your dates and interests — a local expert will shape a journey around the places that move you.</p>
            <p className="mt-5 font-semibold text-[15px]" style={{ color: GOLD }}>Talk to a Local Expert <span aria-hidden="true">→</span></p>
          </Link>
          </Reveal>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 pb-12 sm:pb-14" style={{ maxWidth: 1400 }}>
        <div className="rounded-2xl border px-6 sm:px-10 py-8 sm:py-10 shadow-lg" style={{ backgroundColor: CARD, borderColor: LINE }}>
          <h2 className="font-serif" style={{ color: GREEN, fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>Stay <span className="italic" style={{ color: GOLD }}>Inspired</span></h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: BODY }}>Stories from the ghats, once a month. No noise.</p>
          <div className="mt-6">
            <NewsletterForm />
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  )
}
