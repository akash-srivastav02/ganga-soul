import Link from 'next/link'
import Image from 'next/image'
import { feelings } from '@/data/feelings'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return feelings.map((f) => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const feeling = feelings.find((f) => f.slug === slug)
  if (!feeling) return {}
  return {
    title: `${feeling.title} in Varanasi | Soul of Kashi`,
    description: feeling.desc,
  }
}

export default async function FeelingDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const feeling = feelings.find((f) => f.slug === slug)
  if (!feeling) notFound()
  const others = feelings.filter((f) => f.slug !== slug)

  return (
    <div className="bg-[#FFF8E7] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/experience" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">The Feeling</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-bold">{feeling.title}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative h-[500px] sm:h-[400px] rounded-2xl overflow-hidden">
          <Image src={feeling.image} alt={feeling.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white min-w-0">
            <span className="inline-block border border-white/60 px-3 py-1 rounded-full text-[11px] sm:text-xs tracking-widest uppercase">The Feeling • Varanasi</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-3 leading-tight break-words">{feeling.title}</h1>
            <p className="mt-2 text-base sm:text-lg italic">{feeling.tagline}</p>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-white/90">{feeling.desc}</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12 grid md:grid-cols-3 gap-8 md:gap-10">
        <div className="md:col-span-2 min-w-0">
          <p className="tracking-[0.18em] sm:tracking-[0.3em] text-sm text-[#E67E22]">— WHAT YOU WILL FEEL —</p>
          <h2 className="font-serif text-[28px] sm:text-3xl md:text-4xl mt-2 leading-tight">Varanasi, <span className="italic text-[#E67E22]">felt</span> not just seen.</h2>
          {feeling.story.map((para) => (
            <p key={para.slice(0, 40)} className="mt-4 text-gray-700 leading-relaxed">{para}</p>
          ))}

          <h3 className="font-serif text-2xl mt-10">What to expect</h3>
          <ul className="mt-4 space-y-3 text-gray-700">
            {feeling.expect.map((x) => <li key={x} className="bg-white p-4 rounded-xl shadow leading-relaxed">{x}</li>)}
          </ul>

          <h3 className="font-serif text-2xl mt-10">Where this feeling lives</h3>
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {feeling.related.map((r) => (
              <Link key={r.href} href={r.href} className="bg-white p-4 rounded-xl shadow font-bold text-[#7B1E1E] hover:shadow-lg hover:-translate-y-0.5 transition block">
                {r.label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-10">
            <Link href="/" className="font-bold text-[#7B1E1E] py-1">← Back to Home</Link>
            <Link href="/contact" className="bg-[#E67E22] hover:bg-[#d06a12] transition text-white px-6 py-3 rounded-full font-bold text-center">Plan My Trip →</Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg">Good to know</h3>
            <ul className="mt-3 space-y-3 text-gray-700 list-disc pl-5">
              {feeling.tips.map((t) => <li key={t} className="leading-relaxed">{t}</li>)}
            </ul>
          </div>
          <div className="bg-[#7B1E1E] text-white p-5 sm:p-6 rounded-2xl mt-6">
            <h3 className="font-bold text-lg">Feel it with Soul of Kashi</h3>
            <p className="mt-2 text-gray-200 text-sm">Private boats, local hosts and quiet corners — a journey shaped around what you want to feel, not just what you want to see.</p>
            <Link href="/itinerary" className="block sm:inline-block mt-4 bg-white text-[#7B1E1E] px-6 py-2.5 sm:py-2 rounded-full font-bold text-sm text-center">Explore Journeys →</Link>
          </div>
          <div className="mt-8">
            <h3 className="font-bold text-lg">More feelings to explore</h3>
            <div className="space-y-4 mt-4">
              {others.map((o) => (
                <Link key={o.slug} href={`/feelings/${o.slug}`} className="flex gap-3 sm:gap-4 bg-white p-3 rounded-xl shadow hover:shadow-lg transition min-w-0">
                  <div className="relative w-20 sm:w-24 h-20 rounded-lg overflow-hidden shrink-0"><Image src={o.image} alt={o.title} fill className="object-cover" /></div>
                  <div className="min-w-0"><p className="font-serif font-bold">{o.title}</p><p className="text-sm text-gray-600">{o.desc}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
