'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { faqs as siteFaqs } from '@/data/faqs'
import Reveal from '@/components/Reveal'

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const GOLD_DARK = '#B98A2F'
const CREAM = '#FFF8EC'
const CARD = '#FFFDF7'
const INK = '#2B2118'
const BODY = '#5C4A38'
const MUTED = '#7A6A58'
const LINE = '#EFE3C8'

const categories = ['All', 'Booking', 'Tours', 'Payments', 'Travel Tips', 'Safety']

const categoryOf: Record<string, string> = {
  'Is Varanasi safe for foreign travellers?': 'Safety',
  'What is the best time to visit Varanasi?': 'Travel Tips',
  'What should I wear?': 'Travel Tips',
  'I am not Hindu. Can I still visit the temples?': 'Tours',
  'Can I take photographs on the ghats?': 'Travel Tips',
  'Is the food safe?': 'Travel Tips',
  'How early does the sunrise boat start?': 'Tours',
  'How do I book?': 'Booking',
}

const extraFaqs = [
  { q: 'What is included in the tour price?', a: 'Every Soul of Kashi itinerary typically includes handpicked boutique or luxury stays, private transfers and chauffeur, daily breakfast and select meals as mentioned, expert local guides and spiritual hosts, the sunrise boat ride on the Ganges, priority darshan assistance at Kashi Vishwanath Temple, and all taxes and entrance fees. International flights, visa fees, personal expenses and tips are not included unless specified. A detailed inclusions list is shared with your custom itinerary before you confirm.', category: 'Payments' },
  { q: 'How do I book my journey?', a: 'Simply send us a message with your dates, how many of you are travelling, and where you are staying — or tell us you need help choosing. We will reply personally, suggest the journey that fits your days best, and shape the plan around your arrival and departure. Reserve with a 20% advance, and the balance is payable 7 days before your arrival. Full details are on the Booking & Cancellation Policy page. No complicated forms — just tell us when the river is calling you, and we will be waiting on the ghats to welcome you.', category: 'Booking' },
  { q: 'What is your cancellation policy?', a: 'Cancellation is free 7 or more days before your journey, with a full refund of the advance paid. Between 3 and 6 days before, 50% of the total amount is refunded. Less than 72 hours before travel, no refund applies. Refunds are processed within 7–10 business days to the original payment method. Please read the full Booking & Cancellation Policy page before you book.', category: 'Booking' },
  { q: 'Do I need a visa to travel to India?', a: 'Most foreign travellers need a visa for India. Many nationalities can apply for an e-Visa online before travel — please check the official Indian visa website for your country and apply well in advance. Your passport should be valid for at least six months beyond your travel dates. If you are unsure, ask us and we will point you to the right official guidance.', category: 'Travel Tips' },
  { q: 'Can I customise my itinerary?', a: 'Yes — every journey is shaped around you. Tell us your interests — spiritual, cultural, wellness or photography — and your pace, and we will build a customised itinerary with private guides, flexible timings and the experiences that matter most to you. Date or itinerary changes are complimentary when requested at least 7 days before travel, subject to availability.', category: 'Booking' },
]

const allFaqs = [
  ...siteFaqs.filter((f) => f.q !== 'How do I book?').map((f) => ({ q: f.q, a: f.a, category: categoryOf[f.q] || 'Tours' })),
  ...extraFaqs,
]

export default function Faqs() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [open, setOpen] = useState<number | null>(0)
  const shown = allFaqs.filter((f) => {
    const matchesCategory = category === 'All' || f.category === category
    const q = query.trim().toLowerCase()
    const matchesQuery = q === '' || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
    return matchesCategory && matchesQuery
  })
  return (
    <div className="overflow-x-clip" style={{ backgroundColor: CREAM, color: INK }}>
      <Reveal>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/faqs-hero-ganges-dawn.jpg" alt="The Ganges at dawn, mist over the water and temple silhouettes on the far bank" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.75) 28%, rgba(255,248,236,0.35) 45%, rgba(255,248,236,0) 55%, rgba(255,248,236,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <div className="relative mx-auto px-3 sm:px-5 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]" style={{ color: BODY }}>
              <Link href="/" className="hover:underline" style={{ color: GREEN }}>Home</Link>
              <span className="mx-2" style={{ color: MUTED }}>/</span>
              <span className="font-medium" style={{ color: GOLD_DARK }}>FAQs</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: GOLD_DARK }}>FREQUENTLY ASKED QUESTIONS <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h1 className="font-serif mt-5" style={{ color: GREEN, fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>Frequently Asked <br /><span className="italic" style={{ color: GOLD }}>Questions</span></h1>
            <p className="mt-4 text-[15px] leading-relaxed" style={{ color: BODY }}>Everything you need to know before your sacred journey to Kashi — answered with care, clarity and warmth.</p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="mx-auto px-3 sm:px-5 py-12 sm:py-14" style={{ maxWidth: 1000 }}>
        <p className="text-sm leading-relaxed mb-6" style={{ color: BODY }}>Browse all the questions below, or search for one word — booking, tours, payments, safety — and jump straight to the answer.</p>
        <div className="flex gap-2 rounded-full border bg-white px-5 py-2 shadow-lg" style={{ borderColor: LINE }}>
          <input id="faq-search" value={query} onChange={(e) => setQuery(e.target.value)} type="text" placeholder="Search your question..." className="flex-1 min-w-0 min-h-[44px] bg-transparent text-[15px] outline-none" style={{ color: INK }} />
          <button type="button" onClick={() => document.getElementById('faq-search')?.focus()} className="hidden sm:flex items-center min-h-[44px] px-5 rounded-full font-semibold text-[14px] text-white transition duration-300 hover:brightness-110 cursor-pointer" style={{ backgroundColor: GREEN }}>Search</button>
        </div>
        <div className="flex flex-wrap gap-2 mt-6">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className="min-h-[44px] px-5 rounded-full border font-semibold text-[14px] transition duration-300 cursor-pointer" style={category === c ? { backgroundColor: GREEN, borderColor: GREEN, color: '#FFF8EC' } : { backgroundColor: CARD, borderColor: LINE, color: GREEN }}>{c}</button>
          ))}
        </div>
        {shown.length === 0 ? (
          <p className="mt-10 text-[15px]" style={{ color: BODY }}>No questions match your search. Try different words, or <Link href="/contact" className="font-semibold underline" style={{ color: GREEN }}>ask our team</Link>.</p>
        ) : (
          <div className="mt-8 space-y-3">
            {shown.map((f, fi) => {
              const idx = allFaqs.indexOf(f)
              const isOpen = open === idx
              return (
                <Reveal key={f.q} delay={Math.min(fi * 70, 350)}>
                <div className="rounded-2xl border shadow-lg overflow-hidden" style={{ backgroundColor: CARD, borderColor: isOpen ? GOLD : LINE }}>
                  <button onClick={() => setOpen(isOpen ? null : idx)} className="w-full flex items-center gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 cursor-pointer" aria-expanded={isOpen}>
                    <span className="font-serif font-bold text-[15px] shrink-0" style={{ color: GOLD_DARK }}>{String(idx + 1).padStart(2, '0')}</span>
                    <span className="flex-1 font-serif font-bold text-[17px] sm:text-[19px] leading-snug" style={{ color: GREEN }}>{f.q}</span>
                    <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full border text-[18px] font-bold" style={{ borderColor: GOLD, color: GOLD_DARK }} aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="px-5 sm:px-6 pb-5 sm:pb-6 pl-[52px] sm:pl-[60px] text-[14.5px] leading-relaxed" style={{ color: BODY }}>{f.a}</p>
                  )}
                </div>
                </Reveal>
              )
            })}
          </div>
        )}
        <p className="mt-6 text-[13px]" style={{ color: MUTED }}>Showing {shown.length} of {allFaqs.length} questions</p>

      </section>
      </Reveal>
    </div>
  )
}
