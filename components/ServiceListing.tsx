'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { ReactNode } from 'react'
import EnquiryForm from '@/components/EnquiryForm'
import { ENQUIRY_PHONE_DISPLAY, ENQUIRY_PHONE_TEL, ENQUIRY_WHATSAPP_BASE } from '@/lib/enquiry'

export type ListingCard = {
  name: string
  image: string
  badge: string
  lines: string[]
  amenities?: string[]
  price: number
  pricePrefix?: string
  priceUnit?: string
}

export type TrustItem = { title: string; sub: string; icon: string }

function TrustIcon({ name }: { name: string }) {
  const props = { className: 'w-8 h-8 shrink-0 text-[#B98A2F]', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  switch (name) {
    case 'shield': return (<svg {...props}><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z" /><path d="M9 12l2 2 4-4.5" /></svg>)
    case 'clock': return (<svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>)
    case 'leaf': return (<svg {...props}><path d="M5 19C5 10 11 4 20 4c0 9-5 15-13 15" /><path d="M5 19c2-6 6-10 11-12" /></svg>)
    case 'users': return (<svg {...props}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.6.7 2.5 2.2 2.8 4.7" /></svg>)
    case 'phone': return (<svg {...props}><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>)
    case 'sparkle': return (<svg {...props}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" /></svg>)
    case 'heart': return (<svg {...props}><path d="M12 20.5S3.5 15.5 3.5 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.8c0 5.7-8.5 10.7-8.5 10.7Z" /></svg>)
    case 'home': return (<svg {...props}><path d="M4 21V9l8-6 8 6v12" /><path d="M9 21v-6a3 3 0 0 1 6 0v6M2 21h20" /></svg>)
    case 'check': return (<svg {...props}><path d="M4 12.5l5 5L20 6.5" /></svg>)
    default: return (<svg {...props}><circle cx="12" cy="12" r="8" /></svg>)
  }
}

export default function ServiceListing({ eyebrow, crumb, title, subtitle, heroImage, heroAlt, heroCaption, exploreLabel, fromLine, sectionEyebrow, sectionTitle, sectionSub, cards, cols, trust, footnote, formTitle, formSubtitle, itemPrefix }: {
  eyebrow: string
  crumb: string
  title: ReactNode
  subtitle: string
  heroImage: string
  heroAlt: string
  heroCaption?: string
  exploreLabel: string
  fromLine?: string
  sectionEyebrow: string
  sectionTitle: ReactNode
  sectionSub: string
  cards: ListingCard[]
  cols: 3 | 4 | 5
  trust?: TrustItem[]
  footnote?: string
  formTitle: string
  formSubtitle: string
  itemPrefix: string
}) {
  const items = cards.map((c) => `${itemPrefix}: ${c.name}`)
  const [selected, setSelected] = useState(items[0])
  const scrollToForm = () => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToCards = () => document.getElementById('cards')?.scrollIntoView({ behavior: 'smooth' })
  const gridCls = cols === 5 ? 'sm:grid-cols-2 lg:grid-cols-5' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <div className="bg-[#FFF8E7] text-[#2b2118] overflow-x-clip">
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8E7' }}>
        <div className="absolute inset-0">
          <Image src={heroImage} alt={heroAlt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,231,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8E7 0%, rgba(255,248,231,0.75) 28%, rgba(255,248,231,0.35) 45%, rgba(255,248,231,0) 55%, rgba(255,248,231,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8E7, transparent)' }} />
        </div>
        <div className="relative mx-auto px-4 sm:px-6 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]">
              <Link href="/" className="hover:underline" style={{ color: '#0B3D2E' }}>Home</Link>
              <span className="mx-2" style={{ color: '#7A6A58' }}>/</span>
              <span className="font-medium" style={{ color: '#B98A2F' }}>{crumb}</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: '#B98A2F' }}>{eyebrow} <span className="h-px w-10" style={{ backgroundColor: '#C9A24B' }} /></p>
            <h1 className="font-serif mt-5" style={{ color: '#0B3D2E', fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>{title}</h1>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: '#5C4A38' }}>{subtitle}</p>
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button type="button" onClick={scrollToCards} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3 text-[15px] font-semibold text-white text-center shadow-lg transition duration-300 hover:brightness-110 cursor-pointer">{exploreLabel} <span aria-hidden="true">↓</span></button>
              <a href={ENQUIRY_PHONE_TEL} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#0B3D2E]/40 bg-white/70 px-6 py-3 text-[15px] font-semibold text-[#0B3D2E] text-center backdrop-blur transition duration-300 hover:bg-white">Call to Book</a>
            </div>
            {fromLine && <p className="mt-4 text-sm" style={{ color: '#5C4A38' }}>{fromLine}</p>}
            {trust && trust.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t" style={{ borderColor: 'rgba(11,61,46,0.1)', maxWidth: 640 }}>
                {trust.map((t) => (
                  <div key={t.title} className="min-w-0">
                    <span className="flex" style={{ color: '#B98A2F' }}><TrustIcon name={t.icon} /></span>
                    <p className="font-serif text-[15px] sm:text-[17px] leading-tight mt-2" style={{ color: '#0B3D2E' }}>{t.title}</p>
                    <p className="text-[12px] leading-snug mt-1" style={{ color: '#7A6A58' }}>{t.sub}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          {heroCaption && (
            <div className="mt-10 sm:mt-14 flex items-end justify-between gap-4">
              <p className="rounded bg-[#f3e3c3]/85 px-3 py-1.5 text-xs text-[#5e4a38] sm:text-sm backdrop-blur">{heroCaption}</p>
            </div>
          )}
        </div>
      </section>

      <section id="cards" className="mx-auto max-w-7xl px-4 py-10 sm:py-12 md:px-8 scroll-mt-28">
        <p className="text-center tracking-[0.28em] text-[12px] font-semibold text-[#B98A2F]">{sectionEyebrow}</p>
        <h2 className="font-serif text-center mt-2 text-[#0B3D2E]" style={{ fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>{sectionTitle}</h2>
        <p className="text-center mt-3 text-sm text-[#5C4A38] max-w-2xl mx-auto">{sectionSub}</p>
        <div className={`grid gap-6 mt-10 ${gridCls}`}>
          {cards.map((c) => {
            const itemName = `${itemPrefix}: ${c.name}`
            const waHref = `${ENQUIRY_WHATSAPP_BASE}?text=${encodeURIComponent(`Hello Soul of Kashi, I would like to enquire about: ${itemName}. Please share the details.`)}`
            return (
              <article key={c.name} className="group bg-[#FFFDF6] rounded-[1.35rem] border border-[#EFE0C0] shadow-sm overflow-hidden flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-xl min-w-0">
                <div className="relative h-56 overflow-hidden shrink-0">
                  <Image src={c.image} alt={c.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 text-white px-3 py-1 rounded-full text-[12px] font-bold tracking-widest uppercase shadow" style={{ backgroundColor: '#0B3D2E' }}>{c.badge}</span>
                </div>
                <div className="p-5 sm:p-6 flex flex-col grow min-w-0">
                  <h3 className="text-2xl sm:text-[1.65rem] leading-tight text-[#5E1414]">{c.name}</h3>
                  {c.lines.map((l, i) => <p key={l} className={`${i === 0 ? 'mt-3' : 'mt-1.5'} text-[15px] leading-relaxed text-[#55453A]`}>{l}</p>)}
                  {c.amenities && (
                    <ul className="mt-3 space-y-1.5">
                      {c.amenities.map((a) => <li key={a} className="flex items-center gap-2 text-[13px] text-[#4a3a2c]"><span className="text-[#B45A12]" aria-hidden="true">✓</span>{a}</li>)}
                    </ul>
                  )}
                  <div className="mt-auto pt-5">
                    <div className="pt-4 border-t border-[#EFE0C0]">
                      <p className="font-serif text-[22px] font-bold text-[#6B0F1A]">From ₹{c.price.toLocaleString('en-IN')}{c.priceUnit ? ` ${c.priceUnit}` : ''}</p>
                      <button type="button" onClick={() => { setSelected(itemName); scrollToForm() }} className="mt-3 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3D2E] px-6 py-3 text-[15px] font-semibold text-white shadow transition duration-300 hover:brightness-110 cursor-pointer">Enquire <span aria-hidden="true">→</span></button>
                      <p className="mt-3 flex items-center justify-center gap-4 text-[13px] font-semibold">
                        <a href={ENQUIRY_PHONE_TEL} className="text-[#7B1E1E] hover:underline underline-offset-2">Call</a>
                        <span className="text-[#E3D2B8]" aria-hidden="true">|</span>
                        <a href={waHref} target="_blank" rel="noreferrer" className="text-[#0B3D2E] hover:underline underline-offset-2">WhatsApp</a>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        {footnote && <p className="text-center text-xs text-[#6B5543] mt-6">{footnote}</p>}
      </section>

      <section className="mx-auto max-w-3xl px-4 md:px-8 pb-14 sm:pb-16">
        <p className="text-center tracking-[0.28em] text-[12px] font-semibold text-[#B98A2F]">ENQUIRE NOW</p>
        <h2 className="font-serif text-center mt-2 text-[#0B3D2E]" style={{ fontSize: 'clamp(26px, 3vw, 36px)', lineHeight: 1.1 }}>{formTitle}</h2>
        <p className="text-center mt-3 text-sm text-[#5C4A38]">{formSubtitle}</p>
        <div className="mt-8">
          <EnquiryForm items={items} selected={selected} onSelect={setSelected} title="Send your enquiry" subtitle="We usually reply within 12 hours." />
        </div>
      </section>
    </div>
  )
}
