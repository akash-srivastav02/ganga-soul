'use client'
import { useEffect, useRef, useState } from 'react'

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const GOLD_DARK = '#B98A2F'
const CARD = '#FFFDF7'
const BODY = '#5C4A38'
const MUTED = '#7A6A58'
const LINE = '#EFE3C8'

const bars = [
  { stars: 5, count: 2344 },
  { stars: 4, count: 48 },
  { stars: 3, count: 6 },
  { stars: 2, count: 1 },
  { stars: 1, count: 1 },
]

const stats = [
  { value: 98, suffix: '%', label: 'Would travel again' },
  { value: 35, suffix: '+', label: 'Countries Welcomed' },
  { value: 12, suffix: '+', label: 'Years of Hosting' },
]

function useInViewOnce() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return { ref, inView }
}

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(target * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return value
}

function AnimatedNumber({ target, decimals = 0, suffix = '', active, duration }: { target: number; decimals?: number; suffix?: string; active: boolean; duration?: number }) {
  const value = useCountUp(target, active, duration)
  const text =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-IN')
  return <>{text}{suffix}</>
}

export default function RatingSummary() {
  const { ref, inView } = useInViewOnce()
  return (
    <section className="mx-auto px-3 sm:px-5 py-10 sm:py-12" style={{ maxWidth: 1400 }}>
      <div ref={ref} className="rv-summary-grid rounded-2xl border px-6 sm:px-10 py-8 shadow-lg" style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr 1fr 1fr', gap: 32, alignItems: 'center', backgroundColor: CARD, borderColor: LINE }}>
        <div style={{ textAlign: 'center', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
          <p className="font-serif" style={{ color: GREEN, fontSize: 56, lineHeight: 1, margin: 0 }}><AnimatedNumber target={5} decimals={1} active={inView} /></p>
          <p style={{ color: GREEN, fontSize: 14, fontWeight: 600, marginTop: 4, marginBottom: 0 }}>Excellent</p>
          <p style={{ color: GOLD_DARK, fontSize: 18, letterSpacing: '0.1em', marginTop: 4, marginBottom: 0 }}>★★★★★</p>
          <p style={{ color: BODY, fontSize: 13, fontWeight: 600, marginTop: 8, marginBottom: 0 }}><AnimatedNumber target={2400} suffix="+" active={inView} /> Verified Reviews</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {bars.map((b, i) => (
            <p key={b.stars} style={{ display: 'flex', alignItems: 'center', gap: 8, margin: 0, color: BODY, fontSize: 12.5 }}>
              <span style={{ width: 12, textAlign: 'right', fontWeight: 600 }}>{b.stars}</span>
              <span style={{ flex: 1, height: 8, borderRadius: 999, overflow: 'hidden', backgroundColor: '#EFE3C8' }}><span style={{ display: 'block', height: '100%', borderRadius: 999, width: inView ? `${(b.count / 2344) * 100}%` : '0%', backgroundColor: GOLD, transition: `width 1s cubic-bezier(0.22, 1, 0.36, 1) ${i * 90}ms` }} /></span>
              <span style={{ width: 40, textAlign: 'right', color: MUTED }}><AnimatedNumber target={b.count} active={inView} duration={1100 + i * 90} /></span>
            </p>
          ))}
        </div>
        {stats.map((s, i) => (
          <div key={s.label} style={{ textAlign: 'center', opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)', transition: `opacity 0.6s ease ${200 + i * 120}ms, transform 0.6s ease ${200 + i * 120}ms` }}>
            <p className="font-serif" style={{ color: GREEN, fontSize: 36, lineHeight: 1, margin: 0 }}><AnimatedNumber target={s.value} suffix={s.suffix} active={inView} /></p>
            <p style={{ color: MUTED, fontSize: 13, marginTop: 8, marginBottom: 0 }}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
