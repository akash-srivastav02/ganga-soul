import Link from 'next/link'
import Image from 'next/image'
import { aboutCards } from '@/data/aboutCards'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return aboutCards.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const card = aboutCards.find((c) => c.slug === slug)
  if (!card) return {}
  return { title: `${card.title} | Soul of Kashi`, description: card.desc }
}

export default async function AboutCardDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const card = aboutCards.find((c) => c.slug === slug)
  if (!card) notFound()
  const others = aboutCards.filter((c) => c.slug !== slug)

  return (
    <div className="bg-[#FFF8E7] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center gap-1.5 flex-wrap">
          <Link href="/about" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">About</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-bold">{card.title}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative h-[460px] sm:h-[400px] rounded-2xl overflow-hidden">
          <Image src={card.image} alt={card.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white min-w-0">
            <span className="inline-block border border-white/60 px-3 py-1 rounded-full text-[11px] sm:text-xs tracking-widest uppercase leading-relaxed">{card.eyebrow} • Soul of Kashi</span>
            <h1 className="font-serif text-4xl sm:text-5xl mt-3 leading-tight break-words">{card.title}</h1>
            <p className="mt-2 text-base sm:text-lg italic font-serif max-w-2xl">{card.desc}</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12 grid md:grid-cols-3 gap-8 md:gap-10">
        <div className="md:col-span-2 min-w-0">
          <p className="tracking-[0.2em] sm:tracking-[0.3em] text-sm text-[#E67E22]">THE STORY BEHIND IT</p>
          <h2 className="font-serif text-[28px] sm:text-3xl mt-2 leading-tight">Why this matters to us</h2>
          {card.story.map((para) => (
            <p key={para.slice(0, 40)} className="mt-4 text-gray-700 leading-relaxed">{para}</p>
          ))}

          <h3 className="font-serif text-2xl mt-10">What you will experience</h3>
          <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
            {card.expect.map((x) => <li key={x} className="leading-relaxed">{x}</li>)}
          </ul>

          <h3 className="font-serif text-2xl mt-10">Gentle tips for travellers</h3>
          <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
            {card.tips.map((x) => <li key={x} className="leading-relaxed">{x}</li>)}
          </ul>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-10 gap-4">
            <Link href="/about" className="font-bold text-[#7B1E1E] py-1">← About Soul of Kashi</Link>
            <Link href="/contact" className="bg-[#7B1E1E] hover:bg-[#5e1414] transition text-white px-6 py-3 rounded-full font-bold text-center">Begin your own story</Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="bg-[#7B1E1E] text-white p-5 sm:p-6 rounded-2xl">
            <h3 className="font-serif font-bold text-lg">The river is waiting</h3>
            <p className="mt-2 text-gray-200 text-sm leading-relaxed">Questions before you book — group size, timings, temple entry, how much walking a day involves? Ask us anything. We will answer plainly, and warmly, before you commit to a thing.</p>
            <Link href="/contact" className="block sm:inline-block mt-4 bg-white text-[#7B1E1E] px-6 py-2.5 sm:py-2 rounded-full font-bold text-sm text-center">Plan my trip</Link>
          </div>

          <div className="mt-8">
            <h3 className="font-serif font-bold text-lg">More from the heart of Soul of Kashi</h3>
            <div className="space-y-4 mt-4">
              {others.map((o) => (
                <Link key={o.slug} href={`/about/${o.slug}`} className="flex gap-3 sm:gap-4 bg-white p-3 rounded-xl shadow hover:shadow-lg transition min-w-0">
                  <div className="relative w-20 sm:w-24 h-20 rounded-lg overflow-hidden shrink-0"><Image src={o.image} alt={o.title} fill className="object-cover" /></div>
                  <div className="min-w-0"><p className="text-xs tracking-widest text-[#E67E22]">{o.eyebrow}</p><p className="font-serif font-bold">{o.title}</p><p className="text-sm text-gray-600">{o.desc}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
