import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Playfair_Display, Inter } from 'next/font/google'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  title: 'Ganga Soul | Varanasi, felt - not just seen',
  description: 'Varanasi journeys for foreign travellers - 2 day, 3 day and 5 day journeys, Ganga Aarti, Sarnath, temples, ghats, with English guide and private car.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans bg-[#FFF8E7] text-[#1A1A1A] antialiased overflow-x-clip max-w-full">
        <Navbar />
        <main className="min-w-0 max-w-full overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  ) 
}