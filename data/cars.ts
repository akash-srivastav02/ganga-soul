export type Car = {
  name: string
  badge: string
  desc: string
  seats: string
  bags: string
  price: number
  image: string
}

export const cars: Car[] = [
  { name: 'Hatchback — Swift', badge: 'Best for Short Trips', desc: 'Ideal for couples & quick city travel', seats: '4 + 1 Seats', bags: '1 Bag', price: 1999, image: '/images/car-hatchback-swift.jpg' },
  { name: 'Sedan — Swift Dzire', badge: 'Most Popular', desc: 'Perfect for families & airport transfers', seats: '4 + 1 Seats', bags: '2 Bags', price: 2499, image: '/images/car-sedan-dzire.jpg' },
  { name: 'SUV — Innova Crysta', badge: 'Best for Families', desc: 'Spacious comfort for group & long drives', seats: '6 + 1 Seats', bags: '3 Bags', price: 4499, image: '/images/car-suv-innova.jpg' },
  { name: 'Tempo Traveller', badge: 'For Groups', desc: 'Ideal for group tours, yatras & weddings', seats: '12 + 1 Seats', bags: '12 Bags', price: 5999, image: '/images/car-tempo-traveller.jpg' },
  { name: 'Luxury Sedan', badge: 'Premium Travel', desc: 'Mercedes-Benz / Audi A6 for a premium experience', seats: '4 + 1 Seats', bags: '2 Bags', price: 9999, image: '/images/car-luxury-sedan.jpg' },
]
