import Link from 'next/link'
import Image from 'next/image'
import { experiences } from '@/data/experiences'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const exp = experiences.find((e) => e.slug === slug)
  if (!exp) return {}
  return { title: `${exp.title} — Experience Varanasi | Ganga Soul`, description: exp.desc }
}

export default async function ExperienceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const exp = experiences.find((e) => e.slug === slug)
  if (!exp) notFound()
  const others = experiences.filter((e) => e.slug !== slug)

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center gap-1.5 flex-wrap">
          <Link href="/experience" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Experience</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-bold">{exp.title}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative h-[400px] rounded-2xl overflow-hidden">
          <Image src={exp.image} alt={exp.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <p className="tracking-[0.3em] text-sm">{exp.n} — {exp.tag}</p>
            <h1 className="text-5xl font-bold mt-3">{exp.title}</h1>
            <p className="mt-2 text-lg italic max-w-2xl">{exp.desc}</p>
            <p className="mt-4 text-sm font-bold">{exp.best} • {exp.duration} • Varanasi</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <p className="tracking-[0.3em] text-sm text-[#E67E22]">BEFORE YOU COME</p>
          <h2 className="text-3xl font-bold mt-2">The story behind it</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">{exp.story}</p>

          <h3 className="text-2xl font-bold mt-10">What to expect</h3>
          <p className="mt-3 text-gray-700 leading-relaxed">{exp.expect}</p>

          <h3 className="text-2xl font-bold mt-10">Good to know</h3>
          <p className="mt-3 text-gray-700 leading-relaxed">{exp.etiquette}</p>

          <h3 className="text-2xl font-bold mt-10">Highlights</h3>
          <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
            {exp.points.map((p) => <li key={p}>{p}</li>)}
          </ul>

          <h3 className="text-2xl font-bold mt-10">What’s included</h3>
          <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
            {exp.includes.map((x) => <li key={x} className="leading-relaxed">{x}</li>)}
          </ul>

          <h3 className="text-2xl font-bold mt-10">Tips for visitors from afar</h3>
          <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
            {exp.foreignerTips.map((x) => <li key={x} className="leading-relaxed">{x}</li>)}
          </ul>

          <div className="flex justify-between items-center flex-wrap gap-4 mt-10">
            <Link href="/experience" className="font-bold text-[#7B1E1E]">← All Experiences</Link>
            <Link href="/contact" className="bg-[#7B1E1E] text-white px-6 py-3 rounded-full font-bold">Begin This Experience →</Link>
          </div>
        </div>

        <div>
          <div className="bg-[#7B1E1E] text-white p-6 rounded-2xl">
            <h3 className="font-bold text-lg">{exp.title}</h3>
            <p className="mt-2 text-gray-200 text-sm">{exp.best} • {exp.duration}</p>
            <p className="mt-2 text-gray-200 text-sm">Share your dates and the size of your group, and we will shape this experience around your days in Kashi.</p>
            <Link href="/contact" className="inline-block mt-4 bg-[#E67E22] text-white px-6 py-2 rounded-full font-bold text-sm">Begin This Experience →</Link>
          </div>

          {exp.relatedPlaces.length > 0 && (
            <div className="mt-8">
              <h3 className="font-bold text-lg">Places along the way</h3>
              <ul className="mt-3 divide-y divide-[#7B1E1E]/15 border-y border-[#7B1E1E]/15">
                {exp.relatedPlaces.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/places/${r.slug}`} className="block py-3 font-bold text-[#7B1E1E] hover:underline underline-offset-2">{r.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 pb-12">
        <p className="tracking-[0.3em] text-sm text-[#E67E22]">CONTINUE THE JOURNEY</p>
        <h2 className="text-3xl font-bold mt-2">Other experiences</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {others.map((o) => (
            <div key={o.slug} className="bg-white rounded-2xl shadow overflow-hidden">
              <Link href={`/experience/${o.slug}`} className="block relative h-44 overflow-hidden group">
                <Image src={o.image} alt={o.title} fill className="object-cover group-hover:scale-105 transition duration-500" />
              </Link>
              <div className="p-5">
                <p className="tracking-[0.3em] text-xs text-[#E67E22]">{o.n} — {o.tag}</p>
                <h3 className="text-xl font-bold mt-2">
                  <Link href={`/experience/${o.slug}`} className="hover:text-[#7B1E1E]">{o.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-gray-600">{o.desc}</p>
                <p className="mt-3 text-sm font-bold text-[#7B1E1E]">{o.best} • {o.duration}</p>
                <Link href={`/experience/${o.slug}`} className="inline-block mt-3 font-bold text-[#7B1E1E] hover:underline underline-offset-2">Read more →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
