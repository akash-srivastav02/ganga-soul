import Link from 'next/link'
import Image from 'next/image'
import { experiences } from '@/data/experiences'
import { notFound } from 'next/navigation'
import EnquiryForm from '@/components/EnquiryForm'
import { ENQUIRY_PHONE_DISPLAY, ENQUIRY_PHONE_TEL, ENQUIRY_WHATSAPP_BASE } from '@/lib/enquiry'

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const exp = experiences.find((e) => e.slug === slug)
  if (!exp) return {}
  return { title: `${exp.title} — Experience Varanasi | Soul of Kashi`, description: exp.desc }
}

const heroImage: Record<string, string> = {
  'sunrise-boat-ride': '/images/gallery-hero-ghats-dawn.jpg',
}

const aartiPackages = [
  { name: 'Ganga Aarti Front Seat — 2 Members', badge: 'FRONT SEAT • 2 MEMBERS', desc: 'One ticket which gives you a front seat, Ganga Puja, Abhishek and special prasad for 2 members.', members: 'For 2 members', price: 2100, unit: 'for 2 members', image: '/images/aarti-about-1.jpg' },
  { name: 'Ganga Aarti Front Seat — 5 Members', badge: 'FRONT SEAT • 5 MEMBERS', desc: 'One ticket which gives you a front seat, Ganga Puja, Abhishek and special prasad for 5 members.', members: 'For 5 members', price: 4200, unit: 'for 5 members', image: '/images/aarti-gallery-11.png' },
  { name: 'Private Boat Booking — Ganga Aarti', badge: 'PRIVATE BOAT • 3–4 MEMBERS', desc: 'A private boat from Assi Ghat to Dashashwamedh Ghat — watch the Ganga Aarti from the river, sitting on the boat.', members: 'For three to four members', price: 3500, unit: 'for 3–4 members', image: '/images/aarti-gallery-12.png' },
]

const aartiGallery = [
  { src: '/images/aarti-gallery-1.jpg', alt: 'Priest lighting lamps at the Ganga Aarti' },
  { src: '/images/aarti-gallery-2.jpg', alt: 'Evening Ganga Aarti at Dashashwamedh Ghat' },
  { src: '/images/aarti-gallery-3.jpg', alt: 'Devotees at the Ganga Aarti' },
  { src: '/images/aarti-gallery-4.jpg', alt: 'Aarti flames on the ghats' },
  { src: '/images/aarti-gallery-5.jpg', alt: 'Priests performing the Ganga Aarti' },
  { src: '/images/aarti-gallery-7.jpg', alt: 'Lamps and flowers at the Ganga Aarti' },
  { src: '/images/aarti-gallery-8.jpg', alt: 'The Ganga Aarti ceremony at dusk' },
  { src: '/images/aarti-gallery-9.jpg', alt: 'Devotees offering flowers to Maa Ganga' },
  { src: '/images/aarti-gallery-10.jpg', alt: 'Ganga Aarti on the river' },
  { src: '/images/aarti-about-2.jpg', alt: 'Priest with aarti flame' },
  { src: '/images/aarti-about-3.jpg', alt: 'Aarti at Dashashwamedh Ghat' },
]

export default async function ExperienceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const exp = experiences.find((e) => e.slug === slug)
  if (!exp) notFound()
  const others = experiences.filter((e) => e.slug !== slug)
  const related = exp.slug === 'sunrise-boat-ride'
    ? exp.relatedPlaces.filter((r) => r.slug !== 'ramnagar-fort')
    : exp.relatedPlaces

  return (
    <div className="overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/experience" className="hover:text-[#7B1E1E] hover:underline underline-offset-2">Experience</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#7B1E1E] font-bold">{exp.title}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="relative h-[480px] sm:h-[400px] rounded-2xl overflow-hidden">
          <Image src={heroImage[exp.slug] ?? exp.image} alt={exp.title} fill className="object-cover" priority />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.52) 55%, rgba(0,0,0,0.42))' }}></div>
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 text-white min-w-0">
            <p className="tracking-[0.18em] sm:tracking-[0.3em] text-xs sm:text-sm">{exp.n} — {exp.tag}</p>
            <h1 className="text-4xl sm:text-5xl font-bold mt-3 leading-tight break-words">{exp.title.replace('on the Ganges', 'on the Ganges')}</h1>
            <p className="mt-2 text-base sm:text-lg italic max-w-2xl">{exp.desc}</p>
            <p className="mt-4 text-sm font-bold">{exp.best} • {exp.duration} • Varanasi</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 sm:py-12 grid md:grid-cols-3 gap-8 md:gap-10">
        <div className="md:col-span-2 min-w-0">
          <p className="tracking-[0.2em] sm:tracking-[0.3em] text-sm text-[#E67E22]">BEFORE YOU COME</p>
          <h2 className="text-[28px] sm:text-3xl font-bold mt-2 leading-tight">The story behind it</h2>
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
            {exp.includes.map((x) => <li key={x} className="leading-relaxed">{x.replace('Cushions, and blankets in winter', 'Cushions and blankets in winter')}</li>)}
          </ul>

          <h3 className="text-2xl font-bold mt-10">Tips for visitors from afar</h3>
          <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
            {exp.foreignerTips.map((x) => <li key={x} className="leading-relaxed">{x}</li>)}
          </ul>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-10">
            <Link href="/experience" className="font-bold text-[#7B1E1E] py-1">← All Experiences</Link>
            <Link href="/contact" className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#0B3D2E] hover:brightness-110 transition duration-300 text-white px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg text-center">Plan My Trip →</Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="bg-[#0B3D2E] text-white p-5 sm:p-6 rounded-2xl shadow-lg">
            <h3 className="font-bold text-lg">{exp.title}</h3>
            <p className="mt-2 text-white/85 text-sm">{exp.best} • {exp.duration}</p>
            <p className="mt-2 text-white/85 text-sm">Share your dates and the size of your group, and we will shape this experience around your days in Kashi.</p>
            <Link href="/contact" className="inline-flex min-h-[48px] items-center justify-center gap-2 mt-4 bg-[#C9A24B] text-[#0B3D2E] px-6 py-3 rounded-full font-semibold text-[15px] shadow-lg text-center transition duration-300 hover:brightness-110">Plan My Trip →</Link>
          </div>

          {related.length > 0 && (
            <div className="mt-8">
              <h3 className="font-bold text-lg">Places along the way</h3>
              <ul className="mt-3 divide-y divide-[#7B1E1E]/15 border-y border-[#7B1E1E]/15">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/places/${r.slug}`} className="block py-3 font-bold text-[#7B1E1E] hover:underline underline-offset-2">{r.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {slug === 'evening-ganga-aarti' && (
        <section className="bg-[#FFF8E7] border-y border-[#EFE3C8]">
          <div className="max-w-7xl mx-auto px-4 py-12 sm:py-14">
            <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: '#B98A2F' }}>KASHI • THE SACRED VERSE</p>
            <h2 className="font-serif text-center mt-2" style={{ color: '#0B3D2E', fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>The Shloka of <span className="italic" style={{ color: '#C9A24B' }}>Kashi</span></h2>
            <div className="max-w-3xl mx-auto mt-6 rounded-2xl bg-white border border-[#EFE3C8] p-6 sm:p-8 shadow-sm text-center">
              <p className="text-[18px] sm:text-[20px] leading-relaxed" style={{ color: '#3A2418' }}>विश्वेशं माधवं ढुण्ढिं दण्डपाणिं च भैरवम् ।<br />वन्दे काशीं गुहां गङ्गां भवानीं मणिकर्णिकाम् ॥</p>
              <p className="mt-4 text-[14px] leading-relaxed" style={{ color: '#6B5543' }}>मैं भगवान विश्वेश, भगवान माधव, भगवान धूंधी और हाथ में दण्ड धारण करने वाले भगवान भैरव की पूजा करता हूँ। मैं काशी, गुहा, गंगा, भवानी और मणिकर्णिका को प्रणाम करता हूँ।</p>
              <p className="mt-4 text-[13px] font-semibold tracking-wide" style={{ color: '#B98A2F' }}>ॐ शुद्धि दाता गंगा माता नमो नमो</p>
            </div>

            <p className="text-center tracking-[0.28em] text-[12px] font-semibold mt-14" style={{ color: '#B98A2F' }}>GANGA AARTI PACKAGE</p>
            <h2 className="font-serif text-center mt-2" style={{ color: '#0B3D2E', fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>Book your <span className="italic" style={{ color: '#C9A24B' }}>Ganga Aarti</span></h2>
            <p className="text-center mt-3 text-[15px] leading-relaxed max-w-2xl mx-auto" style={{ color: '#5C4A38' }}>Front seats for the evening aarti at Dashashwamedh Ghat, with Ganga Puja, Abhishek and special prasad — or a private boat on the river.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {aartiPackages.map((pkg) => (
                <div key={pkg.name} className="group bg-[#FFFDF6] rounded-[1.35rem] border border-[#EFE0C0] shadow-sm overflow-hidden flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-xl min-w-0">
                  <div className="relative h-56 overflow-hidden shrink-0">
                    <Image src={pkg.image} alt={pkg.name} fill className="object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute top-4 left-4 text-white px-3 py-1 rounded-full text-[12px] font-bold tracking-widest uppercase shadow" style={{ backgroundColor: '#0B3D2E' }}>{pkg.badge}</span>
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col grow min-w-0">
                    <h3 className="text-2xl sm:text-[1.65rem] leading-tight text-[#5E1414]">{pkg.name}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed" style={{ color: '#55453A' }}>{pkg.desc}</p>
                    <p className="mt-3 text-[13px]" style={{ color: '#6B5543' }}>{pkg.members}</p>
                    <div className="mt-auto pt-5">
                      <div className="pt-4 border-t border-[#EFE0C0]">
                        <p className="font-serif text-[22px] font-bold text-[#6B0F1A]">From ₹{pkg.price.toLocaleString('en-IN')} {pkg.unit}</p>
                        <a href="#aarti-enquiry" className="mt-3 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3 text-[15px] font-semibold text-white shadow transition duration-300 hover:brightness-110">Enquire <span aria-hidden="true">→</span></a>
                        <p className="mt-3 flex items-center justify-center gap-4 text-[13px] font-semibold">
                          <a href={ENQUIRY_PHONE_TEL} className="text-[#7B1E1E] hover:underline underline-offset-2">Call</a>
                          <span className="text-[#E3D2B8]" aria-hidden="true">|</span>
                          <a href={ENQUIRY_WHATSAPP_BASE} target="_blank" rel="noreferrer" className="text-[#0B3D2E] hover:underline underline-offset-2">WhatsApp</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-5 text-[13px]" style={{ color: '#6B5543' }}><span className="font-semibold" style={{ color: '#3A2418' }}>Note:</span> Ganga Puja package ₹2100, ₹1100 rupaye Ganga Puja rasid ₹1000 swayam shulk.</p>

            <p className="text-center tracking-[0.28em] text-[12px] font-semibold mt-14" style={{ color: '#B98A2F' }}>OUR GALLERY</p>
            <h2 className="font-serif text-center mt-2" style={{ color: '#0B3D2E', fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>The Aarti in <span className="italic" style={{ color: '#C9A24B' }}>pictures</span></h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {aartiGallery.map((g) => (
                <div key={g.src} className="relative h-44 sm:h-52 rounded-2xl overflow-hidden group shadow">
                  <Image src={g.src} alt={g.alt} fill className="object-cover group-hover:scale-105 transition duration-500" />
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl px-6 sm:px-8 py-6 shadow-lg text-center" style={{ backgroundColor: '#0B3D2E' }}>
              <p className="font-serif text-[22px] text-white">Ganga Aarti Pujan &amp; Special Participation — Booking Details</p>
              <p className="mt-2 text-[14px] leading-relaxed" style={{ color: '#FBEED3' }}>Booking open 7 days a week &nbsp;•&nbsp; 7:00 am to 6:00 pm</p>
              <p className="mt-1 text-[14px] leading-relaxed" style={{ color: '#FBEED3' }}>Call or WhatsApp: <a href={ENQUIRY_PHONE_TEL} className="font-semibold underline">{ENQUIRY_PHONE_DISPLAY}</a> &nbsp;•&nbsp; <a href={ENQUIRY_WHATSAPP_BASE} target="_blank" rel="noreferrer" className="font-semibold underline">Chat on WhatsApp</a></p>
              <p className="mt-1 text-[12px]" style={{ color: '#C9A24B' }}>Operated by Genoviq Social Vision Trust • Mint House, Nadesar, Varanasi</p>
            </div>

            <div id="aarti-enquiry" className="mt-10 scroll-mt-28">
              <EnquiryForm
                title="Enquire about the Ganga Aarti"
                subtitle="Tell us which package and when — we will confirm your seats and timings."
                items={aartiPackages.map((p) => `Ganga Aarti — ${p.name}`)}
                selected={`Ganga Aarti — ${aartiPackages[0].name}`}
                id="aarti"
              />
            </div>
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 pb-12">
        <p className="tracking-[0.2em] sm:tracking-[0.3em] text-sm text-[#E67E22]">CONTINUE THE JOURNEY</p>
        <h2 className="text-[28px] sm:text-3xl font-bold mt-2 leading-tight">Other experiences</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {others.map((o) => (
            <div key={o.slug} className="bg-white rounded-2xl shadow overflow-hidden">
              <Link href={`/experience/${o.slug}`} className="block relative h-44 overflow-hidden group">
                <Image src={heroImage[o.slug] ?? o.image} alt={o.title} fill className="object-cover group-hover:scale-105 transition duration-500" />
              </Link>
              <div className="p-5 min-w-0">
                <p className="tracking-[0.18em] sm:tracking-[0.3em] text-xs text-[#E67E22]">{o.n} — {o.tag}</p>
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
