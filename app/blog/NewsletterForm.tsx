'use client'
import { useState } from 'react'

const GREEN = '#0B3D2E'
const GOLD = '#C9A24B'
const INK = '#2B2118'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [tried, setTried] = useState(false)
  const [done, setDone] = useState(false)
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  return (
    <div className="w-full sm:w-auto">
      {done ? (
        <p className="min-h-[48px] flex items-center text-[15px] font-semibold" style={{ color: GOLD }}>Thank you — you are on the list.</p>
      ) : (
        <form
          className="flex flex-wrap gap-3 w-full sm:w-auto"
          onBlur={() => setTried(true)}
          onSubmit={(e) => {
            e.preventDefault()
            setTried(true)
            if (valid) setDone(true)
          }}
        >
          <input
            name="email"
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-[48px] flex-1 sm:w-72 bg-white border rounded-full px-5 text-[14px] outline-none"
            style={{ borderColor: '#E3D3B0', color: INK }}
          />
          <button
            type="submit"
            disabled={!valid}
            className={valid ? 'min-h-[48px] px-6 rounded-full font-semibold text-[15px] transition duration-300 hover:brightness-110 cursor-pointer' : 'min-h-[48px] px-6 rounded-full font-semibold text-[15px] opacity-50 cursor-not-allowed'}
            style={{ backgroundColor: GOLD, color: GREEN }}
          >
            Subscribe <span aria-hidden="true">→</span>
          </button>
        </form>
      )}
      {tried && !valid && !done && (
        <p className="text-[12px] mt-2" style={{ color: '#C0392B' }}>Please enter a valid email address</p>
      )}
    </div>
  )
}
