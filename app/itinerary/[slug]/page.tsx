import Link from 'next/link'
import Image from 'next/image'
import { journeys, getJourney } from '@/data/journeys'
import { notFound } from 'next/navigation'
import Reveal from '@/components/Reveal'

export function generateStaticParams() {
  return journeys.map((j) => ({ slug: j.slug }))
}

export default async function JourneyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const journey = getJourney(slug)
  if (!journey) notFound()
  const others = journeys.filter((j) => j.slug !== slug)

  return (
    <div className="overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/itinerary" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Journeys</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-bold">{journey.title} {journey.title2}</span>
        </nav>
      </div>

      <Reveal>
      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative min-h-[600px] sm:min-h-[460px] rounded-2xl overflow-hidden">
          <Image src={journey.image} alt={`${journey.title} ${journey.title2}`} fill className="object-cover" priority style={{ objectPosition: journey.slug === 'kashi-sarnath' ? 'center 20%' : journey.slug === 'kashi-spiritual' ? 'center 70%' : 'center' }} />
          <div className="absolute inset-0 bg-black/45"></div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.15) 55%, transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white max-w-3xl min-w-0">
            <span className="inline-block border border-white/60 px-3 py-1 rounded-full text-xs tracking-widest uppercase">{journey.tag}</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3 leading-tight break-words">{journey.title}&nbsp;<span className="italic text-[#E67E22]">{journey.title2}</span></h1>
            <p className="mt-2 text-base sm:text-lg italic">{journey.feeling}</p>
            <p className="mt-2 text-sm sm:text-base text-gray-100">{journey.desc}</p>
            <div className="flex gap-3 flex-wrap mt-4 text-sm">
              <span className="bg-white/20 px-3 py-1 rounded-full">{journey.days}</span>
              <span className="bg-white/20 px-3 py-1 rounded-full">{journey.place}</span>
              {journey.price && <span className="bg-[#E8762D] px-3 py-1 rounded-full font-bold">{journey.price}</span>}
            </div>
            {journey.price2 && <p className="mt-2 text-sm text-white/90">{journey.price2}</p>}
            {journey.tiers && (journey.tiers.includes('$') ? (
              <ul className="mt-3 space-y-1 text-sm text-white/90">
                {journey.tiers.split('. ').flatMap((seg) => seg.split(' - ')).map((line) => (
                  <li key={line}>• {line.replace(/\.$/, '')}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-white/90">{journey.tiers}</p>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12 grid md:grid-cols-3 gap-8 md:gap-10">
        <div className="md:col-span-2 min-w-0">
          <p className="tracking-[0.2em] sm:tracking-[0.3em] text-sm text-[#E67E22]">THE JOURNEY</p>
          <h2 className="text-[28px] sm:text-3xl font-bold mt-2 leading-tight">A journey to be felt,<br /><span className="italic text-[#7B1E1E]">not just seen.</span></h2>
          {journey.overview.split('\n\n').map((para) => (
            <p key={para.slice(0, 40)} className="mt-4 text-gray-700 leading-relaxed">{para}</p>
          ))}

          <h3 className="text-2xl font-bold mt-10">The rhythm of your days</h3>
          <p className="mt-2 text-gray-600">Mornings belong to the river, afternoons to temples and lanes, and every evening returns you to the water as the lamps are lit.</p>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            {journey.story.map((s, i) => (
              <Reveal key={s.time} delay={Math.min(i * 70, 350)} className="h-full">
              <div className="bg-white h-full p-5 rounded-xl shadow">
                <p className="font-bold text-[#7B1E1E]">{s.time}</p>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{s.text}</p>
              </div>
              </Reveal>
            ))}
          </div>

          <h3 className="text-2xl font-bold mt-12">Day by day, moment by moment</h3>
          <p className="mt-2 text-gray-600">Each day has its own page and its own mood — open a day to walk through it slowly, from the first temple bell to the last lamp on the river.</p>
          <div className="space-y-6 mt-6">
            {journey.daysPlan.map((d, i) => (
              <Reveal key={d.day} delay={Math.min(i * 70, 350)}>
              <article className="bg-white rounded-2xl shadow overflow-hidden group hover:shadow-xl transition">
                <Link href={`/itinerary/${journey.slug}/day-${d.day}`} className="block">
                  <div className="relative h-56 overflow-hidden">
                    <Image src={d.image} alt={`Day ${d.day}: ${d.title}`} fill className="object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute top-4 left-4 bg-[#FFF8E7] px-3 py-1 rounded-full text-xs font-bold">DAY {d.day} OF {journey.daysCount}</span>
                  </div>
                </Link>
                <div className="p-5 sm:p-6 min-w-0">
                  <Link href={`/itinerary/${journey.slug}/day-${d.day}`} className="hover:text-[#7B1E1E]">
                    <h4 className="text-[22px] sm:text-2xl font-bold leading-tight break-words">Day {d.day}: {d.title}</h4>
                  </Link>
                  <p className="mt-3 text-gray-600 leading-relaxed">{d.desc}</p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-700">
                    {d.items.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2"><span className="text-[#E67E22] font-bold">✓</span><span>{item}</span></li>
                    ))}
                    {d.items.length > 3 && <li className="text-gray-500 pl-5">{d.items.length - 3 === 1 ? '+ 1 more moment awaits on the day page' : `+ ${d.items.length - 3} more moments await on the day page`}</li>}
                  </ul>
                  <Link href={`/itinerary/${journey.slug}/day-${d.day}`} className="block sm:inline-block mt-5 bg-[#7B1E1E] hover:bg-[#5e1414] transition text-white px-6 py-3 rounded-full font-bold text-sm text-center">Open Day {d.day} →</Link>
                </div>
              </article>
              </Reveal>
            ))}
          </div>

          <h3 className="text-2xl font-bold mt-12">Who this journey is for</h3>
          <ul className="grid sm:grid-cols-2 gap-4 mt-4">
            {journey.whoFor.map((w) => (
              <li key={w} className="bg-white p-4 rounded-xl shadow text-gray-700 leading-relaxed">{w}</li>
            ))}
          </ul>

          <div className="grid sm:grid-cols-2 gap-6 mt-12">
            <Reveal className="h-full">
            <div className="bg-white h-full p-6 rounded-2xl shadow">
              <h3 className="text-xl font-bold text-[#7B1E1E]">What&apos;s included</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-700">
                {journey.includes.map((x) => (
                  <li key={x} className="flex gap-2 leading-relaxed"><span className="text-[#E67E22] font-bold">✓</span><span>{x}</span></li>
                ))}
              </ul>
            </div>
            </Reveal>
            <Reveal delay={70} className="h-full">
            <div className="bg-white h-full p-6 rounded-2xl shadow">
              <h3 className="text-xl font-bold text-[#7B1E1E]">Not included</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-700">
                {journey.notIncludes.map((x) => (
                  <li key={x} className="flex gap-2 leading-relaxed"><span className="text-gray-400 font-bold">—</span><span>{x}</span></li>
                ))}
              </ul>
            </div>
            </Reveal>
          </div>

          <p className="mt-4 text-sm text-gray-600">Every journey is shaped around your dates, your pace and where you are staying — tell us about your trip and we will confirm the details of your days with you personally.</p>

          <h3 className="text-2xl font-bold mt-12">Good to know before you come</h3>
          <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
            {journey.tips.map((tip) => (
              <li key={tip} className="leading-relaxed">{tip}</li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-12">
            <Link href="/itinerary" className="font-bold text-[#7B1E1E] py-1">← Back to all Journeys</Link>
            <Link href="/contact" className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#0B3D2E] hover:brightness-110 transition duration-300 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg text-center">Plan My Trip →</Link>
          </div>
        </div>

        <div className="min-w-0 self-start" style={{ position: 'sticky', top: 96 }}>
          <Reveal>
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg">Journey at a glance</h3>
            <p className="text-sm text-gray-600 mt-1">Everything you need to picture your days by the river.</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-gray-500">Duration</dt><dd className="font-bold text-right">{journey.days}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-gray-500">Stay</dt><dd className="font-bold text-right">{journey.stay}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-gray-500">Group</dt><dd className="font-bold text-right">{journey.group}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-gray-500">Places</dt><dd className="font-bold text-right">{journey.place}</dd></div>
            </dl>
            <div className="border-t mt-5 pt-5 space-y-2">
              {journey.daysPlan.map((d) => (
                <Link key={d.day} href={`/itinerary/${journey.slug}/day-${d.day}`} className="flex justify-between gap-3 text-sm py-1 hover:text-[#7B1E1E]">
                  <span className="font-bold shrink-0" style={{ whiteSpace: 'nowrap' }}>Day {d.day}</span>
                  <span className="text-gray-600 text-right min-w-0" title={d.title} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.title}</span>
                </Link>
              ))}
            </div>
          </div>
          </Reveal>

          <Reveal>
          <div className="bg-[#0B3D2E] text-white p-5 sm:p-6 rounded-2xl mt-6 shadow-lg">
            <h3 className="font-bold text-lg">Begin this journey</h3>
            <p className="mt-2 text-white/85 text-sm leading-relaxed">Share your dates and arrival time, and we will be waiting to welcome you to the ghats — your first evening ends with the aarti, your first morning with sunrise on the Ganga.</p>
            <Link href="/contact" className="inline-flex min-h-[48px] items-center justify-center gap-2 mt-4 bg-[#C9A24B] text-[#0B3D2E] px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg text-center transition duration-300 hover:brightness-110">Plan My Trip →</Link>
          </div>
          </Reveal>

          <div className="mt-8">
            <h3 className="font-bold text-lg">Other journeys</h3>
            <div className="space-y-4 mt-4">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={Math.min(i * 70, 350)} className="h-full">
                <Link href={`/itinerary/${o.slug}`} className="flex h-full gap-3 sm:gap-4 bg-white p-3 rounded-xl shadow hover:shadow-lg transition min-w-0">
                  <div className="relative w-20 sm:w-24 h-20 rounded-lg overflow-hidden shrink-0">
                    <Image src={o.image} alt={`${o.title} ${o.title2}`} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold">{o.title} {o.title2}</p>
                    <p className="text-sm text-gray-600">{o.days} • {o.place}</p>
                    <p className="text-sm text-gray-600">{o.desc}</p>
                  </div>
                </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
