export type Room = {
  name: string
  guests: string
  size: string
  view: string
  amenities: string[]
  price: number
  image: string
}

export const rooms: Room[] = [
  { name: 'Standard Room', guests: '2 Guests', size: '260 sq.ft', view: 'City View', amenities: ['High-Speed Wi-Fi', 'Air Conditioning', 'Tea / Coffee Maker'], price: 2499, image: '/images/room-standard.jpg' },
  { name: 'Deluxe Room', guests: '2 Guests', size: '320 sq.ft', view: 'River View', amenities: ['High-Speed Wi-Fi', 'Partial Ganga View', 'Complimentary Breakfast'], price: 3499, image: '/images/room-deluxe.jpg' },
  { name: 'Premium Room', guests: '2 Guests', size: '420 sq.ft', view: 'Ganga View • Balcony', amenities: ['High-Speed Wi-Fi', 'Full Ganga View', 'Premium Bath Amenities'], price: 4999, image: '/images/room-premium.jpg' },
  { name: 'Suite', guests: '3 Guests', size: '650 sq.ft', view: 'Private Sitting Area', amenities: ['High-Speed Wi-Fi', 'Separate Living Area', 'Panoramic River View'], price: 7999, image: '/images/room-suite.jpg' },
]
