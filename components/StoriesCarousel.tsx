'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { stories } from '@/data/stories'

const AUTO_MS = 5000

export default function StoriesCarousel() {
  // Start on the middle review, matching the original design.
  const [active, setActive] = useState(1)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const total = stories.length

  const go = useCallback(
    (index: number) => setActive(((index % total) + total) % total),
    [total],
  )
  const next = useCallback(() => go(active + 1), [active, go])
  const prev = useCallback(() => go(active - 1), [active, go])

  // Auto-advance; pauses on hover/focus/touch and for reduced-motion users.
  useEffect(() => {
    if (paused || total < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      setActive((a) => (a + 1) % total)
    }, AUTO_MS)
    return () => clearInterval(id)
  }, [paused, total, active])

  // Rotate so the active review sits in the featured centre slot.
  const ordered = [0, 1, 2].map((offset) => {
    const index = (((active - 1 + offset) % total) + total) % total
    return { story: stories[index], index, featured: offset === 1 }
  })

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Traveller reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true)
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
        }
        touchX.current = null
        setPaused(false)
      }}
    >
      <div key={active} className="story-slide grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 items-stretch min-w-0">
        {ordered.map(({ story: s, featured }) => (
          <article
            key={s.id}
            aria-label={`Review by ${s.name} from ${s.city}`}
            className={
              featured
                ? 'flex flex-col min-w-0 rounded-[20px] bg-[#FFF6E3] text-[#3A1710] p-5 sm:p-7 shadow-2xl md:-my-3 md:py-10'
                : 'hidden md:flex md:flex-col min-w-0 rounded-[20px] bg-white/[0.06] border border-[#E8762D]/35 text-white p-7'
            }
          >
            <p className="text-center tracking-[0.3em] text-[#F2A65A] text-sm" aria-label="Rated five stars">★★★★★</p>
            <p className={`mt-5 text-[15px] leading-relaxed break-words ${featured ? 'text-[#4A2A20]' : 'text-white/90'}`}>“{s.quote}”</p>
            <div className="mt-auto pt-7 flex items-center gap-3 min-w-0">
              <span className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 ring-2 ring-[#F2C48D]/60">
                <Image src={s.image} alt="" fill className="object-cover" />
              </span>
              <span>
                <span className="block font-serif text-[17px] leading-tight">{s.name}</span>
                <span className={`block text-[13px] ${featured ? 'text-[#7A5A4C]' : 'text-white/70'}`}>{s.city}</span>
                <span className={`block text-[12px] mt-0.5 ${featured ? 'text-[#A06A4F]' : 'text-[#F2C48D]/80'}`}>{s.trip}</span>
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:gap-5 mt-8 sm:mt-10 -mx-3 sm:mx-0 max-w-[calc(100%+1.5rem)] sm:max-w-full">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="order-2 sm:order-none w-11 h-11 shrink-0 rounded-full border border-[#E8762D]/50 text-[#F2A65A] flex items-center justify-center hover:bg-[#E8762D] hover:text-white transition cursor-pointer"
        >
          ←
        </button>
        <div className="order-1 sm:order-none w-full sm:w-auto flex flex-wrap items-center justify-center" role="tablist" aria-label="Choose a review">
          {stories.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show review ${i + 1} of ${total}: ${s.name}`}
              onClick={() => go(i)}
              className="min-w-[40px] min-h-[44px] px-0 flex items-center justify-center cursor-pointer"
            >
              <span aria-hidden="true" className={`block h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-[#E8762D]' : 'w-2.5 bg-white/40 hover:bg-white/70'}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="order-3 sm:order-none w-11 h-11 shrink-0 rounded-full border border-[#E8762D]/50 text-[#F2A65A] flex items-center justify-center hover:bg-[#E8762D] hover:text-white transition cursor-pointer"
        >
          →
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        Review {active + 1} of {total}: {stories[active].name}
      </p>
    </div>
  )
}
