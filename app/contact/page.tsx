'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { ReactNode } from 'react'
import Reveal from '@/components/Reveal'

const GREEN = '#0B3D2E'
const ERR = '#C0392B'

const inputCls = 'block w-full min-w-0 max-w-full border border-[#E3D2B8] bg-white rounded-lg px-4 py-2.5 mt-1.5 text-base sm:text-[15px] outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20'
const labelCls = 'font-semibold block text-sm text-[#3A2418]'

const trust = [
  { title: 'Private & personal', sub: 'Curated for you, not a group', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 shrink-0"><path d="M12 20c-4-2.5-7-5-7-9 2.5 0 5 1 7 3 2-2 4.5-3 7-3 0 4-3 6.5-7 9Z"/><path d="M12 14V6M9 9c0-2 1.3-3.5 3-4 1.7.5 3 2 3 4"/></svg>) },
  { title: 'Local on the ground', sub: 'Born and based in Varanasi', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 shrink-0"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>) },
  { title: 'No obligation', sub: 'No payment now', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 shrink-0"><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15Zm0 0c3-6 7-10 12-12"/></svg>) },
]

const rows: { label: string; value: string; sub: string; icon: ReactNode; href?: string }[] = [
  { label: 'Email us', value: 'hello@soulofkashi.com', sub: 'We reply within 12 hours', href: 'mailto:hello@soulofkashi.com', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>) },
  { label: 'WhatsApp', value: '+91 98765 43210', sub: 'Chat with us directly', href: 'https://wa.me/919876543210', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z"/></svg>) },
  { label: 'Our base in Varanasi', value: 'Varanasi, Uttar Pradesh, India', sub: 'Meet us at the ghats, over chai', icon: (<svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 22s-7-6-7-12a7 7 0 1 1 14 0c0 6-7 12-7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>) },
  { label: 'We are here', value: 'Every day, 9 am – 8 pm IST', sub: 'We are here every day', icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>) },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', country: '', email: '', whatsapp: '', startDate: '', endDate: '' })
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
  const filled = (v: string) => v.trim() !== ''
  const valid =
    filled(form.name) && filled(form.country) && emailValid && filled(form.whatsapp) && form.startDate !== '' && form.endDate !== ''
  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))
  const err = (bad: boolean, msg: string) =>
    tried && bad ? <p className="text-[12px] mt-1.5" style={{ color: ERR }}>{msg}</p> : null
  return (
    <div className="bg-[#FFF8E7] text-[#3A2418] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-10 md:py-12 grid lg:grid-cols-[1.12fr_0.88fr] gap-8 items-start">
        <div>
          <Reveal>
          <div className="text-center px-2">
            <p className="text-[14px]"><Link href="/" className="hover:underline" style={{ color: '#0B3D2E' }}>Home</Link><span className="mx-2" style={{ color: '#7A6A58' }}>/</span><span className="font-medium" style={{ color: '#B98A2F' }}>Contact</span></p>
            <p className="flex items-center justify-center gap-2 sm:gap-3 tracking-[0.16em] sm:tracking-[0.32em] text-[11px] md:text-xs font-bold mt-5" style={{ color: '#B98A2F' }}><span className="w-5 sm:w-10 shrink-0 h-px" style={{ backgroundColor: '#C9A24B' }} />CONTACT&nbsp;&nbsp;/&nbsp;&nbsp;PLAN MY TRIP<span className="w-5 sm:w-10 shrink-0 h-px" style={{ backgroundColor: '#C9A24B' }} /></p>
            <h1 className="font-serif leading-[1.08] mt-4" style={{ color: '#0B3D2E', fontSize: 'clamp(40px, 4.5vw, 64px)' }}>Tell us your dates.</h1>
            <p className="mt-5 text-[15px] leading-relaxed text-[#5A4636] max-w-lg mx-auto">Share a few details and our Varanasi-based team will craft a calm, personal journey around the ghats, aartis, lanes and river — at your pace.</p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-center items-start w-fit sm:w-auto mx-auto mt-7 text-left gap-3 sm:gap-0">
              {trust.map((t, i) => (
                <div key={t.title} className={`flex items-center gap-3 px-0 sm:px-4 py-1 text-[#B45A12] ${i > 0 ? 'sm:border-l border-[#E3D2B8]' : ''}`}>
                  {t.icon}
                  <span><b className="block text-sm text-[#3A2418]">{t.title}</b><span className="text-xs text-[#6B5543]">{t.sub}</span></span>
                </div>
              ))}
            </div>
          </div>
          </Reveal>

          <Reveal>
          <form
            className="bg-white border border-[#EFE0C6] p-5 sm:p-6 md:p-8 rounded-3xl shadow-sm mt-9 min-w-0"
            onBlur={() => setTried(true)}
            onSubmit={(e) => {
              e.preventDefault()
              setTried(true)
              if (valid) setSent(true)
            }}
          >
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-serif text-[26px] sm:text-3xl text-[#5E1414]">Begin your enquiry</h2>
              <p className="text-xs text-[#6B5543] pb-1">We usually reply within 12 hours.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4 mt-6 [&>*]:min-w-0">
              <div><label htmlFor="name" className={labelCls}>Name <span className="text-[#C0392B]">*</span></label><input id="name" name="name" type="text" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={set('name')} className={inputCls} />{err(!filled(form.name), 'Please enter your name')}</div>
              <div><label htmlFor="country" className={labelCls}>Country <span className="text-[#C0392B]">*</span></label><input id="country" name="country" type="text" required autoComplete="country-name" placeholder="Where you are travelling from" value={form.country} onChange={set('country')} className={inputCls} />{err(!filled(form.country), 'Please enter your country')}</div>
              <div><label htmlFor="email" className={labelCls}>Email <span className="text-[#C0392B]">*</span></label><input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className={inputCls} />{err(!emailValid, 'Please enter a valid email address')}</div>
              <div><label htmlFor="whatsapp" className={labelCls}>WhatsApp <span className="text-[#C0392B]">*</span></label><input id="whatsapp" name="whatsapp" type="tel" required autoComplete="tel" placeholder="Include your country code" value={form.whatsapp} onChange={set('whatsapp')} className={inputCls} />{err(!filled(form.whatsapp), 'Please enter your WhatsApp number')}</div>
              <div><label htmlFor="start-date" className={labelCls}>Travel start date <span className="text-[#C0392B]">*</span></label><input id="start-date" name="startDate" type="date" required value={form.startDate} onChange={set('startDate')} className={inputCls} />{err(form.startDate === '', 'Please choose your travel start date')}</div>
              <div><label htmlFor="end-date" className={labelCls}>Travel end date <span className="text-[#C0392B]">*</span></label><input id="end-date" name="endDate" type="date" required value={form.endDate} onChange={set('endDate')} className={inputCls} />{err(form.endDate === '', 'Please choose your travel end date')}</div>
              <div><label htmlFor="travellers" className={labelCls}>Number of travellers <span className="text-[#C0392B]">*</span></label><select id="travellers" name="travellers" className={inputCls}><option>2 travellers</option><option>1 traveller</option><option>3 travellers</option><option>4+ travellers</option></select></div>
            </div>
            <div className="mt-4"><label htmlFor="plan" className={labelCls}>Journey <span className="text-[#C0392B]">*</span></label><select id="plan" name="plan" className={inputCls}><option>Kashi Discovery — 2 Days, $149 / person</option><option>Kashi Spiritual Experience — 3 Days / 2 Nights, $179 / person</option><option>Sacred Kashi — 4 Days, $229 / person</option><option>Kashi &amp; Sarnath — 5 Days, $299 / person</option><option>Complete Spiritual Journey — 7 Days, $449 / person</option><option>Custom — tell us what you have in mind</option></select><p className="text-xs text-[#6B5543] mt-1.5">Choose a starting point — we can tailor any duration.</p></div>
            <div className="mt-4"><label htmlFor="notes" className={labelCls}>What do you want to feel or see most?</label><textarea id="notes" name="notes" rows={3} placeholder="Tell us what matters to you — sunrise boat, Ganga aarti, old lanes, silks, silence, food, photography..." className={inputCls}></textarea><p className="text-xs text-[#6B5543] mt-1 text-right">Optional, but helps us design better</p></div>
            <button type="submit" disabled={!valid} className={valid ? 'w-full min-h-[48px] inline-flex items-center justify-center gap-2 transition duration-300 hover:brightness-110 text-white py-3.5 rounded-full font-semibold mt-2 shadow-lg' : 'w-full min-h-[48px] inline-flex items-center justify-center gap-2 text-white py-3.5 rounded-full font-semibold mt-2 opacity-50 cursor-not-allowed'} style={{ backgroundColor: GREEN }}>Design My Trip&nbsp;&nbsp;→</button>
            {sent && (<p className="text-center text-[13px] leading-relaxed mt-3 px-4 py-3 rounded-xl" style={{ backgroundColor: '#EAF3EC', color: GREEN }}>Thank you — your enquiry is ready. This is a demo form, so nothing was sent yet. Connect the form before launch and your message will reach our team.</p>)}
            <p className="text-xs text-[#6B5543] text-center mt-3">Your details stay private. We only use them to plan your journey.</p>
            <p className="text-[11px] text-[#9A8268] text-center mt-1">Demo form: it does not send anywhere yet — connect it before launch.</p>
          </form>
          </Reveal>
        </div>

        <div>
          <Reveal>
          <div className="relative h-[300px] sm:h-[340px] md:h-[400px] rounded-3xl overflow-hidden shadow-sm">
            <Image src="/images/contact-river.jpg" alt="Diyas floating on the Ganges at dusk near Dashashwamedh Ghat" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
              <p className="text-2xl sm:text-[26px] leading-tight font-serif italic">The river at dusk,<br />as it glows for you.</p>
              <p className="mt-2 text-sm text-white/90">Diyas on the ghats at dusk</p>
            </div>
          </div>
          </Reveal>

          <Reveal>
          <div className="bg-[#FFFBF0] border border-[#EFE0C6] p-5 sm:p-6 md:p-7 rounded-3xl shadow-sm mt-6 min-w-0">
            <h2 className="font-serif text-[26px] sm:text-[28px] text-[#5E1414]">Speak with us</h2>
            <p className="text-sm text-[#6B5543] mt-1">Prefer to talk first? Reach us directly —</p>
            <div className="space-y-4 mt-5">
              {rows.map((r) => {
                const inner = (<><span className="w-11 h-11 rounded-full bg-[#FBEED3] text-[#7B1E1E] flex items-center justify-center shrink-0">{r.icon}</span><span className="min-w-0"><span className="block text-xs text-[#6B5543]">{r.label}</span><b className="block text-[15px] text-[#3A2418] break-words">{r.value}</b><span className="block text-xs text-[#6B5543]">{r.sub}</span></span></>)
                return r.href ? <a key={r.label} href={r.href} className="flex items-center gap-4 hover:opacity-80 transition">{inner}</a> : <div key={r.label} className="flex items-center gap-4">{inner}</div>
              })}
            </div>
            <div className="bg-[#FBEED3] border border-[#F0D9AE] p-4 rounded-xl mt-6 flex gap-3">
              <span className="text-[#B45A12] text-lg leading-none mt-0.5">•</span>
              <span><b className="block text-sm text-[#5E1414]">No payment now.</b><span className="text-xs text-[#6B5543]">Just share your dates — we will take care of the rest.</span></span>
            </div>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[15px] text-white shadow-lg transition duration-300 hover:brightness-110" style={{ backgroundColor: '#0B3D2E' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" /></svg>
              Chat on WhatsApp
            </a>
            <p className="text-center text-[13px] text-[#6B5543] mt-3">
              Prefer email? <a href="mailto:hello@soulofkashi.com" className="font-semibold underline" style={{ color: '#0B3D2E' }}>Write to hello@soulofkashi.com</a>
            </p>
                                  </div>
          </Reveal>

          <div className="flex flex-wrap items-center gap-3 mt-5 px-1">
            <span className="flex -space-x-2">{['A', 'M', 'S'].map((n) => <span key={n} className="w-9 h-9 rounded-full bg-[#7B1E1E] text-[#FFF3D6] border-2 border-[#FFF8E7] flex items-center justify-center text-xs font-bold">{n}</span>)}</span>
            <span className="text-xs leading-relaxed text-[#6B5543]"><b className="text-[#3A2418]">Trusted by travellers</b><br />from 20+ countries&nbsp; <span className="text-[#E67E22] tracking-widest">★★★★★</span></span>
          </div>
        </div>
      </div>
    </div>
  )
}
