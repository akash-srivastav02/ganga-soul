export type Temple = {
  name: string
  tag: string
  desc: string
  price: number
  image: string
}

export const temples: Temple[] = [
  { name: 'Kashi Vishwanath Temple', tag: 'JYOTIRLINGA', desc: 'One of the twelve Jyotirlingas, dedicated to Lord Shiva in the heart of Kashi.', price: 999, image: '/images/temple-vishwanath.jpg' },
  { name: 'Annapurna Temple', tag: 'GODDESS OF NOURISHMENT', desc: 'Sacred abode of Goddess Annapurna, the divine provider of food and nourishment.', price: 499, image: '/images/temple-annapurna.jpg' },
  { name: 'Sankat Mochan Hanuman Temple', tag: 'HANUMAN MANDIR', desc: 'A revered temple of Lord Hanuman, believed to remove troubles and grant strength.', price: 499, image: '/images/temple-sankat-mochan.jpg' },
  { name: 'Kaal Bhairav Temple', tag: 'GUARDIAN OF KASHI', desc: 'The fierce form of Lord Bhairav, considered the guardian deity of Kashi.', price: 499, image: '/images/temple-kaalbhairav.jpg' },
  { name: 'Durga Temple', tag: 'SHAKTI PEETH', desc: 'A vibrant red temple dedicated to Goddess Durga, symbol of divine power.', price: 499, image: '/images/temple-durga.jpg' },
  { name: 'Tulsi Manas Mandir', tag: 'RAMAYANA HERITAGE', desc: 'Where Goswami Tulsidas composed the Ramcharitmanas, a timeless treasure of devotion.', price: 499, image: '/images/temple-tulsi-manas.jpg' },
]
