'use client'
import { useState } from 'react'
import { ENQUIRY_PHONE_DISPLAY, ENQUIRY_PHONE_TEL, ENQUIRY_WHATSAPP_BASE, enquiryWhatsAppUrl, submitEnquiry } from '@/lib/enquiry'

const GREEN = '#0B3D2E'
const ERR = '#C0392B'
const inputCls = 'block w-full min-w-0 max-w-full border border-[#E3D2B8] bg-white rounded-lg px-4 py-2.5 mt-1.5 text-base sm:text-[15px] outline-none focus:border-[#E67E22] focus:ring-2 focus:ring-[#E67E22]/20'
const labelCls = 'font-semibold block text-sm text-[#3A2418]'

export default function EnquiryForm({ items, selected, onSelect, title, subtitle, id = 'enquiry' }: {
  items: string[]
  selected?: string
  onSelect?: (v: string) => void
  title: string
  subtitle: string
  id?: string
}) {
  const [localSelected, setLocalSelected] = useState(selected ?? items[0])
  const current = onSelect ? (selected ?? items[0]) : localSelected
  const handleSelect = (v: string) => {
    if (onSelect) onSelect(v)
    else setLocalSelected(v)
  }
  const [form, setForm] = useState({ name: '', phone: '', date: '', message: '' })
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  const filled = (v: string) => v.trim() !== ''
  const valid = filled(form.name) && filled(form.phone) && form.date !== '' && filled(current)
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const err = (bad: boolean, msg: string) => tried && bad ? <p className="text-[12px] mt-1.5" style={{ color: ERR }}>{msg}</p> : null
  const waHref = enquiryWhatsAppUrl({ item: current, name: form.name || '—', phone: form.phone || '—', date: form.date || undefined, message: form.message || undefined })
  return (
    <div id={id} className="bg-white border border-[#EFE0C6] p-5 sm:p-6 md:p-8 rounded-3xl shadow-sm min-w-0 scroll-mt-28">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="font-serif text-[26px] sm:text-3xl text-[#5E1414]">{title}</h2>
        <p className="text-xs text-[#6B5543] pb-1">{subtitle}</p>
      </div>
      <form
        className="min-w-0"
        onBlur={() => setTried(true)}
        onSubmit={(e) => {
          e.preventDefault()
          setTried(true)
          if (valid) {
            submitEnquiry({ item: current, name: form.name.trim(), phone: form.phone.trim(), date: form.date, message: form.message.trim() || undefined })
            setSent(true)
          }
        }}
      >
        <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4 mt-6 [&>*]:min-w-0">
          <div className="sm:col-span-2"><label htmlFor={`${id}-item`} className={labelCls}>What would you like to enquire about? <span className="text-[#C0392B]">*</span></label><select id={`${id}-item`} value={current} onChange={(e) => handleSelect(e.target.value)} className={inputCls}>{items.map((it) => <option key={it} value={it}>{it}</option>)}</select></div>
          <div><label htmlFor={`${id}-name`} className={labelCls}>Name <span className="text-[#C0392B]">*</span></label><input id={`${id}-name`} type="text" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={set('name')} className={inputCls} />{err(!filled(form.name), 'Please enter your name')}</div>
          <div><label htmlFor={`${id}-phone`} className={labelCls}>Phone / WhatsApp <span className="text-[#C0392B]">*</span></label><input id={`${id}-phone`} type="tel" required autoComplete="tel" placeholder="Include your country code" value={form.phone} onChange={set('phone')} className={inputCls} />{err(!filled(form.phone), 'Please enter your phone or WhatsApp number')}</div>
          <div className="sm:col-span-2"><label htmlFor={`${id}-date`} className={labelCls}>Preferred date <span className="text-[#C0392B]">*</span></label><input id={`${id}-date`} type="date" required value={form.date} onChange={set('date')} className={inputCls} />{err(form.date === '', 'Please choose a date')}</div>
          <div className="sm:col-span-2"><label htmlFor={`${id}-message`} className={labelCls}>Anything else you would like us to know?</label><textarea id={`${id}-message`} rows={3} placeholder="Tell us what matters to you — group size, timings, special needs..." value={form.message} onChange={set('message')} className={inputCls}></textarea><p className="text-xs text-[#6B5543] mt-1 text-right">Optional, but helps us plan better</p></div>
        </div>
        <button type="submit" disabled={!valid} className={valid ? 'w-full min-h-[48px] inline-flex items-center justify-center gap-2 transition duration-300 hover:brightness-110 text-white py-3.5 rounded-full font-semibold mt-2 shadow-lg' : 'w-full min-h-[48px] inline-flex items-center justify-center gap-2 text-white py-3.5 rounded-full font-semibold mt-2 opacity-50 cursor-not-allowed'} style={{ backgroundColor: GREEN }}>Send Enquiry on WhatsApp&nbsp;&nbsp;→</button>
        {sent && (<p className="text-center text-[13px] leading-relaxed mt-3 px-4 py-3 rounded-xl" style={{ backgroundColor: '#EAF3EC', color: GREEN }}>Thank you — opening WhatsApp with your enquiry ready to send. If WhatsApp does not open, call us on {ENQUIRY_PHONE_DISPLAY}.</p>)}
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <a href={waHref} target="_blank" rel="noreferrer" className="flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[15px] text-white shadow-lg transition duration-300 hover:brightness-110" style={{ backgroundColor: '#0B3D2E' }}>Chat on WhatsApp</a>
          <a href={ENQUIRY_PHONE_TEL} className="flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[15px] text-[#0B3D2E] shadow-lg transition duration-300 hover:brightness-110 border border-[#0B3D2E]/30 bg-white">Call {ENQUIRY_PHONE_DISPLAY}</a>
        </div>
        <p className="text-xs text-[#6B5543] text-center mt-3">Your details stay private. We only use them to plan your journey.</p>
      </form>
    </div>
  )
}
