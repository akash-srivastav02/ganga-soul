import Link from 'next/link'
import Image from 'next/image'
import { journeys, getJourney } from '@/data/journeys'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return journeys.flatMap((j) =>
    j.daysPlan.map((d) => ({ slug: j.slug, day: `day-${d.day}` })),
  )
}

export default async function JourneyDayPage({
  params,
}: {
  params: Promise<{ slug: string; day: string }>
}) {
  const { slug, day: dayParam } = await params
  const journey = getJourney(slug)
  if (!journey) notFound()

  const match = /^day-(\d+)$/.exec(dayParam)
  if (!match) notFound()
  const dayNumber = Number(match[1])
  const day = journey.daysPlan.find((d) => d.day === dayNumber)
  if (!day) notFound()

  const prev = journey.daysPlan.find((d) => d.day === dayNumber - 1)
  const next = journey.daysPlan.find((d) => d.day === dayNumber + 1)

  return (
    <div className="overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/itinerary" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Journeys</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/itinerary/${journey.slug}`} className="hover:text-[#7B1E1E] hover:underline underline-offset-2">{journey.title} {journey.title2}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-bold">Day {day.day}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative h-[540px] sm:h-[440px] rounded-2xl overflow-hidden">
          <Image src={day.image} alt={`Day ${day.day}: ${day.title}`} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/45"></div>
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white max-w-3xl min-w-0">
            <span className="inline-block border border-white/60 px-3 py-1 rounded-full text-[11px] sm:text-xs tracking-widest uppercase leading-relaxed">
              {journey.title} {journey.title2} • Day {day.day} of {journey.daysCount}
            </span>
            <h1 className="text-[32px] sm:text-4xl md:text-5xl font-bold mt-3 leading-tight break-words">Day {day.day}: {day.title}</h1>
            <p className="mt-2 text-base sm:text-lg italic">{journey.feeling}</p>
            <p className="mt-2 text-sm sm:text-base text-gray-100">{journey.desc}</p>
            <div className="flex gap-3 flex-wrap mt-4 text-sm">
              <span className="bg-white/20 px-3 py-1 rounded-full">{journey.days}</span>
              <span className="bg-white/20 px-3 py-1 rounded-full">{journey.place}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12 grid md:grid-cols-3 gap-8 md:gap-10">
        <div className="md:col-span-2 min-w-0">
          <p className="tracking-[0.2em] sm:tracking-[0.3em] text-sm text-[#E67E22]">DAY {day.day} OF {journey.daysCount}</p>
          <h2 className="text-[28px] sm:text-3xl font-bold mt-2 leading-tight">A day to be felt,<br /><span className="italic text-[#7B1E1E]">not just seen.</span></h2>
          <p className="mt-4 text-gray-700 leading-relaxed text-base sm:text-lg">{day.desc}</p>

          <h3 className="text-2xl font-bold mt-10">Day {day.day}, moment by moment</h3>
          <p className="mt-2 text-gray-600">Walk through it slowly — from the first temple bell to the last lamp on the river.</p>
          <ol className="mt-5 space-y-4">
            {day.items.map((item, i) => (
              <li key={item} className="flex gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-xl shadow min-w-0">
                <span className="shrink-0 w-9 h-9 rounded-full bg-[#7B1E1E] text-white font-bold flex items-center justify-center text-sm">{i + 1}</span>
                <p className="text-gray-700 leading-relaxed">{item}</p>
              </li>
            ))}
          </ol>

          <div className="bg-[#FFF8E7] border border-[#E67E22]/40 p-5 sm:p-6 rounded-2xl mt-10 min-w-0">
            <h3 className="text-xl font-bold text-[#7B1E1E]">Good to know before you come</h3>
            <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
              {journey.tips.slice(0, 4).map((tip) => (
                <li key={tip} className="leading-relaxed">{tip}</li>
              ))}
            </ul>
            <Link href={`/itinerary/${journey.slug}`} className="inline-block mt-5 font-bold text-[#7B1E1E] hover:underline underline-offset-2">
              Read the full story of this journey →
            </Link>
          </div>

          <nav aria-label="Day navigation" className="grid sm:grid-cols-2 gap-4 mt-12">
            {prev ? (
              <Link href={`/itinerary/${journey.slug}/day-${prev.day}`} className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
                <p className="text-sm text-gray-500">← The day before</p>
                <p className="font-bold mt-1">Day {prev.day}: {prev.title}</p>
              </Link>
            ) : (
              <Link href={`/itinerary/${journey.slug}`} className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
                <p className="text-sm text-gray-500">← Back to journey</p>
                <p className="font-bold mt-1">{journey.title} {journey.title2} — the full journey</p>
              </Link>
            )}
            {next ? (
              <Link href={`/itinerary/${journey.slug}/day-${next.day}`} className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition sm:text-right">
                <p className="text-sm text-gray-500">The day that follows →</p>
                <p className="font-bold mt-1">Day {next.day}: {next.title}</p>
              </Link>
            ) : (
              <Link href="/contact" className="bg-[#7B1E1E] text-white p-5 rounded-2xl shadow hover:bg-[#5e1414] transition sm:text-right">
                <p className="text-sm text-gray-200">Where this journey rests</p>
                <p className="font-bold mt-1">Plan This Journey →</p>
              </Link>
            )}
          </nav>

          <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-2 mt-10">
            <Link href={`/itinerary/${journey.slug}`} className="font-bold text-[#7B1E1E] py-1 min-w-0">← Back to {journey.title} {journey.title2}</Link>
            <Link href="/itinerary" className="text-sm underline">All journeys</Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg break-words">{journey.title} {journey.title2}</h3>
            <p className="text-sm text-gray-600 mt-1">{journey.days} • {journey.place} • {journey.stay} • {journey.group}</p>
            <div className="mt-5 space-y-3">
              {journey.daysPlan.map((d) => (
                <Link
                  key={d.day}
                  href={`/itinerary/${journey.slug}/day-${d.day}`}
                  aria-current={d.day === day.day ? 'page' : undefined}
                  className={d.day === day.day
                    ? 'flex gap-3 items-center bg-[#FFF8E7] border border-[#E67E22] p-3 rounded-xl'
                    : 'flex gap-3 items-center bg-white border p-3 rounded-xl hover:border-[#7B1E1E] transition'}
                >
                  <span className="relative w-16 h-14 rounded-lg overflow-hidden shrink-0">
                    <Image src={d.image} alt={`Day ${d.day}: ${d.title}`} fill className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-widest text-[#E67E22]">DAY {d.day}</span>
                    <span className="block font-bold text-sm leading-snug">{d.title}</span>
                  </span>
                </Link>
              ))}
            </div>
            <Link href={`/itinerary/${journey.slug}`} className="inline-block mt-5 font-bold text-[#7B1E1E] hover:underline underline-offset-2">← Back to the full journey</Link>
          </div>

          <div className="bg-[#7B1E1E] text-white p-5 sm:p-6 rounded-2xl mt-6">
            <h3 className="font-bold text-lg">Begin this journey</h3>
            <p className="mt-2 text-gray-200 text-sm leading-relaxed">Share your dates and arrival time, and we will be waiting to welcome you to the ghats — your first evening ends with the aarti, your first morning with sunrise on the Ganga.</p>
            <Link href="/contact" className="block sm:inline-block mt-4 bg-white text-[#7B1E1E] px-6 py-2.5 sm:py-2 rounded-full font-bold text-sm text-center">Plan This Journey →</Link>
          </div>
        </div>
      </div>

      <section className="bg-[#7B1E1E] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="tracking-[0.2em] sm:tracking-[0.3em] text-sm text-[#E67E22]">THE RIVER CALLS</p>
          <h2 className="text-[30px] sm:text-4xl font-bold mt-2 leading-tight">Come, sit by the Ganga <span className="italic text-[#E67E22]">at dusk.</span></h2>
          <p className="mt-3 text-gray-200">{journey.feeling} The {journey.title} {journey.title2} journey is shaped around your dates, your pace and where you are staying — tell us about your trip and we will shape your days with you personally.</p>
          <Link href="/contact" className="block sm:inline-block mt-6 bg-[#FFF8E7] text-[#7B1E1E] px-6 py-3 rounded-full font-bold text-center hover:bg-white transition">Plan This Journey →</Link>
        </div>
      </section>
    </div>
  )
}
