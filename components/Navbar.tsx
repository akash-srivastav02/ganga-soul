'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/itinerary', label: 'Journeys' },
  { href: '/places', label: 'Places' },
  { href: '/experience', label: 'Experience' },
  { href: '/private-luxury', label: 'Private & Luxury' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

const moreLinks = [
  { href: '/puja', label: 'Puja' },
  { href: '/temples', label: 'Temples' },
  { href: '/book-a-car', label: 'Book a Car' },
  { href: '/rooms-suites', label: 'Rooms & Suites' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reviews', label: 'Guest Reviews' },
  { href: '/blog', label: 'Travel Blog' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/booking-policy', label: 'Booking Policy' },
]

function LotusMark({ className = 'w-11 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M32 4c3 6 3 12 0 18-3-6-3-12 0-18Z" />
      <path d="M18 10c5 3 8 8 9 14-6-1-10-5-12-11M46 10c-5 3-8 8-9 14 6-1 10-5 12-11" />
      <path d="M6 22c7 7 16 10 26 10s19-3 26-10c-8 1-14 0-20-3M6 22c8 1 14 0 20-3" />
      <path d="M14 36c6 2 12 3 18 3s12-1 18-3" strokeLinecap="round" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isJourneys = pathname === '/itinerary'
  const moreActive = moreLinks.some((l) => pathname === l.href || pathname.startsWith(l.href + '/'))

  return (
    <header
      className={
        isHome
          ? 'absolute inset-x-0 top-0 z-50 bg-transparent text-white'
          : 'bg-[#FFF8EC] border-b border-[#e8dcc8] sticky top-0 z-50'
      }
    >
      {isJourneys && (
        <div className="bg-[#560B14] text-[#FBE3BC] text-[12.5px]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 min-w-0">
            <p className="flex items-center gap-2.5 min-w-0 text-[11.5px] sm:text-[12.5px] leading-snug">
              <LotusMark className="w-6 h-4 text-[#F2A65A]" />
              <span>Varanasi — Guided spiritual journeys</span>
            </p>
          </div>
        </div>
      )}

      <nav className="max-w-[1280px] mx-auto flex justify-between items-center gap-2 px-4 sm:px-6 lg:px-10 py-3 sm:py-4 min-w-0">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 leading-none min-w-0 min-h-[44px]">
          <LotusMark className={isHome ? 'w-10 h-8 sm:w-12 sm:h-9 shrink-0 text-[#F2C48D]' : 'w-10 h-8 sm:w-12 sm:h-9 shrink-0 text-[#C96A24]'} />
          <span className="min-w-0">
            <span className={`block font-serif text-[20px] sm:text-[24px] tracking-[0.06em] sm:tracking-[0.08em] whitespace-nowrap ${isHome ? 'text-white' : 'text-[#6B0F1A]'}`}>SOUL OF KASHI</span>
            <span className={`block text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.45em] mt-1 whitespace-nowrap ${isHome ? 'text-[#F2C48D]' : 'text-[#C96A24]'}`}>— VARANASI —</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7 text-[15px]">
          {links.map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname === l.href || pathname.startsWith(l.href + '/')
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={
                  isHome
                    ? active
                      ? 'font-semibold text-white border-b-2 border-[#C9A24B] pb-1'
                      : 'text-white/90 hover:text-white transition'
                    : active
                      ? 'font-semibold text-[#6B0F1A] border-b-2 border-[#C9A24B] pb-1'
                      : 'text-[#3A241C] hover:text-[#6B0F1A] transition'
                }
              >
                {l.label}
              </Link>
            )
          })}
          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button
              type="button"
              onClick={() => setMoreOpen(true)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={
                isHome
                  ? moreActive
                    ? 'font-semibold text-white border-b-2 border-[#C9A24B] pb-1 flex items-center gap-1 cursor-pointer'
                    : 'text-white/90 hover:text-white transition flex items-center gap-1 cursor-pointer'
                  : moreActive
                    ? 'font-semibold text-[#6B0F1A] border-b-2 border-[#C9A24B] pb-1 flex items-center gap-1 cursor-pointer'
                    : 'text-[#3A241C] hover:text-[#6B0F1A] transition flex items-center gap-1 cursor-pointer'
              }
            >
              More <span aria-hidden="true" style={{ fontSize: 11 }}>▾</span>
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[#e8dcc8] bg-[#FFF8EC] py-2 shadow-xl z-50">
                {moreLinks.map((l) => {
                  const active = pathname === l.href || pathname.startsWith(l.href + '/')
                  return (
                    <Link key={l.href} href={l.href} onClick={() => setMoreOpen(false)} aria-current={active ? 'page' : undefined} className="block px-5 py-2.5 text-[15px] transition hover:bg-[#FDF3DC]" style={{ color: active ? '#0B3D2E' : '#3A241C', fontWeight: active ? 600 : 400 }}>
                      {l.label}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={
              isHome
                ? 'hidden lg:inline-flex items-center gap-2 bg-[#C9A24B] hover:brightness-110 transition text-[#0B3D2E] min-h-[48px] px-6 rounded-full font-semibold text-sm shadow-lg shadow-black/20'
                : 'hidden lg:inline-flex items-center gap-2 bg-[#0B3D2E] hover:brightness-110 transition text-white min-h-[48px] px-6 rounded-full font-semibold text-sm shadow-lg'
            }
          >
            Plan My Trip <span aria-hidden="true">→</span>
          </Link>
          <button onClick={() => setOpen(!open)} className="lg:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center cursor-pointer" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-6 h-6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-6 h-6" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-[#FFF8EC] text-[#2A1410] border-t border-[#e8dcc8] px-4 sm:px-6 py-3 shadow-xl max-w-full">
          {links.map((l) => {
            const active = l.href === '/' ? pathname === '/' : pathname === l.href || pathname.startsWith(l.href + '/')
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className="flex items-center min-h-[48px] py-2 font-semibold" style={{ color: active ? '#0B3D2E' : '#6B0F1A', borderLeft: active ? '4px solid #C9A24B' : '4px solid transparent', paddingLeft: 12 }}>
                {l.label}
              </Link>
            )
          })}
          <p className="mt-4 mb-1 text-[11px] font-bold tracking-[0.28em]" style={{ color: '#B98A2F' }}>MORE</p>
          {moreLinks.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + '/')
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className="flex items-center min-h-[48px] py-2 font-semibold" style={{ color: active ? '#0B3D2E' : '#6B0F1A', borderLeft: active ? '4px solid #C9A24B' : '4px solid transparent', paddingLeft: 12 }}>
                {l.label}
              </Link>
            )
          })}
          <Link href="/contact" onClick={() => setOpen(false)} className="flex items-center justify-center min-h-[48px] mt-2 bg-[#0B3D2E] text-white text-center px-5 py-3 rounded-full font-semibold">
            Plan My Trip →
          </Link>
        </div>
      )}
    </header>
  )
}
