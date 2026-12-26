import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Booking & Cancellation Policy | Soul of Kashi, Varanasi',
  description: 'How to book a Soul of Kashi journey, payment methods, cancellation and refund terms, changes to your booking, and weather and safety.',
}

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const GOLD_DARK = '#B98A2F'
const CREAM = '#FFF8EC'
const CARD = '#FFFDF7'
const INK = '#2B2118'
const BODY = '#5C4A38'
const MUTED = '#7A6A58'
const LINE = '#EFE3C8'

const tiers = [
  { mark: '✓', title: '7 or More Days Before', big: 'Free Cancellation', note: 'Full refund of the advance paid', bg: '#EAF3EC', markColor: GREEN },
  { mark: '½', title: '3 to 6 Days Before', big: '50% Refund', note: '50% of total amount refunded', bg: '#FBF3DC', markColor: GOLD_DARK },
  { mark: '✕', title: 'Less than 72 Hours', big: 'No Refund', note: 'No refund applicable', bg: '#FBEDEA', markColor: '#9B2C2C' },
]

export default function BookingPolicy() {
  return (
    <div className="overflow-x-clip" style={{ backgroundColor: CREAM, color: INK }}>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#FFF8EC' }}>
        <div className="absolute inset-0">
          <Image src="/images/booking-hero-ganges-temple.jpg" alt="The Ganges at dawn with a temple silhouette on the far bank" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '72% center' }} />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(255,248,236,0.55)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #FFF8EC 0%, rgba(255,248,236,0.75) 28%, rgba(255,248,236,0.35) 45%, rgba(255,248,236,0) 55%, rgba(255,248,236,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0" style={{ height: 96, background: 'linear-gradient(to top, #FFF8EC, transparent)' }} />
        </div>
        <div className="relative mx-auto px-3 sm:px-5 py-12 sm:py-14 flex flex-col justify-center" style={{ maxWidth: 1400, minHeight: 560 }}>
          <div className="flex flex-col justify-center min-w-0" style={{ maxWidth: 640 }}>
            <p className="text-[14px]" style={{ color: BODY }}>
              <Link href="/" className="hover:underline" style={{ color: GREEN }}>Home</Link>
              <span className="mx-2" style={{ color: MUTED }}>/</span>
              <span className="font-medium" style={{ color: GOLD_DARK }}>Booking Policy</span>
            </p>
            <p className="flex items-center gap-3 tracking-[0.28em] text-[12px] font-semibold mt-5" style={{ color: GOLD_DARK }}>BEFORE YOU BOOK <span className="h-px w-10" style={{ backgroundColor: GOLD }} /></p>
            <h1 className="font-serif mt-5" style={{ color: GREEN, fontSize: 'clamp(40px, 4.5vw, 64px)', lineHeight: 1.05 }}>Booking &amp; <span className="italic" style={{ color: GOLD }}>Cancellation</span> Policy</h1>
            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed" style={{ color: BODY }}>Everything you need to know before you reserve your journey with us — clear, fair and thoughtfully crafted for your peace of mind.</p>
            <p className="mt-5 inline-flex self-start items-center gap-2 border rounded-full px-4 py-2 text-[13px] font-semibold" style={{ borderColor: GOLD, color: GREEN }}>Transparent Terms &nbsp;•&nbsp; No Hidden Charges</p>
          </div>
        </div>
      </section>

      <section className="mx-auto px-3 sm:px-5 py-12 sm:py-14" style={{ maxWidth: 1400 }}>
        <p className="text-center tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>— PLEASE READ BEFORE YOU BOOK —</p>
        <h2 className="font-serif text-center mt-2" style={{ color: GREEN, fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.1 }}>Our Policy <span className="italic" style={{ color: GOLD }}>at a Glance</span></h2>
        <p className="text-center mt-3 text-sm" style={{ color: BODY }}>Simple, transparent terms designed around your travel experience in Kashi.</p>

        <div className="grid lg:grid-cols-3 gap-5 mt-10">
          <div className="rounded-2xl border p-6 sm:p-7 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full" style={{ backgroundColor: '#F3EAD2', color: GOLD_DARK }} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="3.5" y="5" width="17" height="16" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M9 15.5l2 2 4-4.5" /></svg></span>
              <h3 className="font-serif text-[24px]" style={{ color: GREEN }}>How to Book</h3>
            </div>
            <ol className="mt-6 space-y-5">
              <li className="flex gap-3"><span className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full border font-bold text-[13px]" style={{ borderColor: GOLD, color: GOLD_DARK }}>1</span><span><span className="block font-semibold text-[15px]" style={{ color: INK }}>Share your travel dates &amp; preferences</span><span className="block text-[13.5px] leading-relaxed mt-0.5" style={{ color: BODY }}>Enquire online, by phone or WhatsApp.</span></span></li>
              <li className="flex gap-3"><span className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full border font-bold text-[13px]" style={{ borderColor: GOLD, color: GOLD_DARK }}>2</span><span><span className="block font-semibold text-[15px]" style={{ color: INK }}>Reserve with 20% Advance</span><span className="block text-[13.5px] leading-relaxed mt-0.5" style={{ color: BODY }}>Secure your journey with a 20% advance payment.</span></span></li>
              <li className="flex gap-3"><span className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full border font-bold text-[13px]" style={{ borderColor: GOLD, color: GOLD_DARK }}>3</span><span><span className="block font-semibold text-[15px]" style={{ color: INK }}>Balance 7 Days Before</span><span className="block text-[13.5px] leading-relaxed mt-0.5" style={{ color: BODY }}>The remaining balance is payable at least 7 days prior to your arrival.</span></span></li>
            </ol>
            <p className="mt-6 rounded-full px-4 py-2 text-[13px] text-center" style={{ backgroundColor: '#F3EAD2', color: BODY }}>Your dates are held for 48 hours while we confirm availability.</p>
          </div>

          <div className="rounded-2xl border p-6 sm:p-7 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full" style={{ backgroundColor: '#F3EAD2', color: GOLD_DARK }} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6.5 15h4" /></svg></span>
              <h3 className="font-serif text-[24px]" style={{ color: GREEN }}>Payment Methods</h3>
            </div>
            <ul className="mt-6 space-y-5">
              <li><span className="block font-semibold text-[15px]" style={{ color: INK }}>Credit &amp; Debit Cards</span><span className="block text-[13.5px] mt-0.5" style={{ color: BODY }}>Visa, Mastercard, American Express</span></li>
              <li><span className="block font-semibold text-[15px]" style={{ color: INK }}>UPI &amp; Instant Transfer</span><span className="block text-[13.5px] mt-0.5" style={{ color: BODY }}>For guests in India</span></li>
              <li><span className="block font-semibold text-[15px]" style={{ color: INK }}>Bank Transfer / Wire</span><span className="block text-[13.5px] mt-0.5" style={{ color: BODY }}>Details shared on confirmation</span></li>
              <li><span className="block font-semibold text-[15px]" style={{ color: INK }}>Secure Payments</span><span className="block text-[13.5px] mt-0.5" style={{ color: BODY }}>All transactions are encrypted &amp; secure</span></li>
            </ul>
            <p className="flex flex-wrap gap-2 mt-6">
              {['VISA', 'Mastercard', 'AMEX', 'UPI', 'PayPal'].map((m) => (
                <span key={m} className="text-[12px] font-bold px-3 py-1.5 rounded-full border" style={{ borderColor: LINE, color: GREEN, backgroundColor: '#FFF8EC' }}>{m}</span>
              ))}
            </p>
          </div>

          <div className="rounded-2xl border p-6 sm:p-7 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full" style={{ backgroundColor: '#F3EAD2', color: GOLD_DARK }} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" /><path d="M3.5 4.5v4.4h4.4M12 8v4l2.8 1.8" /></svg></span>
              <h3 className="font-serif text-[24px]" style={{ color: GREEN }}>Cancellation &amp; Refunds</h3>
            </div>
            <p className="mt-4 text-[13.5px]" style={{ color: BODY }}>Please note our tiered policy below.</p>
            <style>{`@media (min-width: 640px) { .tiers-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; } }`}</style>
            <div className="tiers-grid gap-2 mt-4" style={{ display: 'grid', gridTemplateColumns: '1fr' }}>
              {tiers.map((t) => (
                <div key={t.title} className="rounded-xl p-3 text-center" style={{ backgroundColor: t.bg }}>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white font-bold text-[15px]" style={{ color: t.markColor }} aria-hidden="true">{t.mark}</span>
                  <p className="font-semibold text-[12px] leading-snug mt-2" style={{ color: INK }}>{t.title}</p>
                  <p className="font-serif font-bold text-[14px] leading-snug mt-1" style={{ color: GREEN }}>{t.big}</p>
                  <p className="text-[12px] leading-snug mt-1" style={{ color: BODY }}>{t.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-relaxed" style={{ color: BODY }}>Refunds are processed within 7–10 business days to the original payment method.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mt-5">
          <div className="rounded-2xl border p-6 sm:p-7 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full" style={{ backgroundColor: '#F3EAD2', color: GOLD_DARK }} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M4 20h4.5L20 8.5a2.1 2.1 0 0 0-3-3L5.5 17 4 20Z" /><path d="M14.5 6.5l3 3" /></svg></span>
              <h3 className="font-serif text-[24px]" style={{ color: GREEN }}>Changes to Your Booking</h3>
            </div>
            <ul className="mt-5 space-y-3 text-[14px] leading-relaxed" style={{ color: BODY }}>
              <li>• Date or itinerary changes are complimentary when requested at least 7 days before travel, subject to availability.</li>
              <li>• Changes within 7 days may incur a small rescheduling fee depending on arrangements.</li>
              <li>• Name changes are allowed with prior intimation and valid ID.</li>
            </ul>
            <p className="mt-5 text-[13.5px]" style={{ color: BODY }}>We will always do our best to accommodate your plans.</p>
          </div>

          <div className="rounded-2xl border p-6 sm:p-7 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ backgroundColor: CARD, borderColor: LINE }}>
            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full" style={{ backgroundColor: '#F3EAD2', color: GOLD_DARK }} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 3v2M5.6 5.6l1.4 1.4M18.4 5.6 17 7" /><path d="M7 17.5h10a3.5 3.5 0 0 0 .6-6.9 4.5 4.5 0 0 0-8.7-1.2A3 3 0 0 0 7 17.5Z" /></svg></span>
              <h3 className="font-serif text-[24px]" style={{ color: GREEN }}>Weather &amp; Safety</h3>
            </div>
            <ul className="mt-5 space-y-3 text-[14px] leading-relaxed" style={{ color: BODY }}>
              <li>• Boat rides are subject to river conditions, water levels and local regulations.</li>
              <li>• In case of unsafe weather or high water levels, we may reschedule or offer an alternative experience.</li>
              <li>• Your safety is our priority — life jackets are provided on all boat rides.</li>
              <li>• Please follow the guidance of our local host and boat operator at all times.</li>
            </ul>
            <p className="mt-5 rounded-full px-4 py-2 text-[13px] text-center" style={{ backgroundColor: '#EAF3EC', color: BODY }}>River conditions may change due to monsoon or festivals.</p>
          </div>

          <div className="group relative overflow-hidden rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ minHeight: 280 }}>
            <Image src="/images/home-devotion.jpg" alt="Devotees in prayer on the ghats at dusk" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.15) 55%, transparent)' }} />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-white">
              <p className="font-serif italic text-[22px] leading-snug">&ldquo;Travel with trust,<br />journey with heart.&rdquo;</p>
              <p className="mt-3 text-[12px] tracking-[0.28em] text-white/80">— SOUL OF KASHI</p>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border px-6 sm:px-8 py-6 shadow-lg" style={{ backgroundColor: CARD, borderColor: LINE }}>
          <p className="tracking-[0.28em] text-[12px] font-semibold" style={{ color: GOLD_DARK }}>GOOD TO KNOW</p>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            <p className="text-[14px] leading-relaxed" style={{ color: BODY }}><span className="font-semibold" style={{ color: GREEN }}>Price held for 48 hours.</span> Your quoted price is held for 48 hours.</p>
            <p className="text-[14px] leading-relaxed" style={{ color: BODY }}><span className="font-semibold" style={{ color: GREEN }}>Changes are complimentary.</span> Date or itinerary changes are complimentary when requested at least 7 days before travel.</p>
            <p className="text-[14px] leading-relaxed" style={{ color: BODY }}><span className="font-semibold" style={{ color: GREEN }}>Refunds in 7–10 days.</span> Refunds are processed within 7–10 business days to the original payment method.</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border px-6 sm:px-8 py-6 shadow-lg text-center" style={{ backgroundColor: '#0B3D2E', borderColor: '#0B3D2E' }}>
          <p className="font-serif text-[22px] text-white">Operated by Genoviq Social Vision Trust</p>
          <p className="mt-2 text-[14px] leading-relaxed" style={{ color: '#FBEED3' }}>Mint House, Nadesar, Varanasi &nbsp;•&nbsp; Call or WhatsApp: <a href="tel:+919120595762" className="font-semibold underline">+91 91205 95762</a></p>
          <p className="mt-1 text-[12px]" style={{ color: '#C9A24B' }}>Powered by Genoviq Social Vision Trust</p>
        </div>

      </section>
    </div>
  )
}
