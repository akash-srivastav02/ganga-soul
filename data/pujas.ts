export type Puja = {
  name: string
  venue: string
  duration: string
  price: number
  image: string
}

export const pujas: Puja[] = [
  { name: 'Rudrabhishek', venue: 'Kashi Vishwanath Temple', duration: '1.5 Hours', price: 2500, image: '/images/puja-rudrabhishek.jpg' },
  { name: 'Mangala Aarti Puja', venue: 'Kashi Vishwanath Temple', duration: '45 Minutes', price: 1100, image: '/images/puja-mangala-aarti.jpg' },
  { name: 'Maha Mrityunjaya Jaap', venue: 'At Your Stay / Kashi Vishwanath', duration: '2 Hours', price: 3100, image: '/images/puja-maha-mrityunjaya.jpg' },
  { name: 'Satyanarayan Katha', venue: 'Your Home / Ghat Venue', duration: '1.5 Hours', price: 2100, image: '/images/puja-satyanarayan.jpg' },
  { name: 'Ganga Aarti Puja', venue: 'Dashashwamedh Ghat', duration: '1 Hour', price: 1500, image: '/images/puja-ganga-aarti.jpg' },
  { name: 'Kashi Vishwanath Darshan Puja', venue: 'Kashi Vishwanath Temple', duration: '1 Hour', price: 1800, image: '/images/puja-darshan.jpg' },
]
