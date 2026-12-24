export type JourneyDay = {
  day: number
  title: string
  desc: string
  items: string[]
  image: string
}

export type Journey = {
  slug: string
  id: string
  days: string
  daysCount: number
  tag: string
  title: string
  title2: string
  fullTitle: string
  feeling: string
  desc: string
  image: string
  cats: string[]
  popular: boolean
  story: { time: string; text: string }[]
  highlights?: string[]
  stay: string
  group: string
  place: string
  price?: string
  price2?: string
  tiers?: string
  overview: string
  whoFor: string[]
  includes: string[]
  notIncludes: string[]
  tips: string[]
  daysPlan: JourneyDay[]
}

export const journeys: Journey[] = [
  {
    slug: 'kashi-discovery',
    id: 'kashi-discovery',
    days: '2 Days · 1 Night',
    daysCount: 2,
    tag: 'TOUR PACKAGE • STARTING PRICE',
    title: 'Kashi Discovery',
    title2: '',
    fullTitle: 'Kashi Discovery - 2 Days',
    feeling: 'Two days, the essentials only — river, temple, aarti, food, and home.',
    desc: 'The essentials only, in 2 days: one sunrise boat ride, Kashi Vishwanath, the old city, one evening aarti and Banarasi food. No Sarnath, no yoga, no silk workshop.',
    image: '/images/hero-varanasi.jpg',
    cats: ['varanasi'],
    popular: false,
    story: [
      { time: 'Morning', text: 'One sunrise boat ride past the ghats, from Assi to Manikarnika — the only boat ride on this trip, first thing on Day 2.' },
      { time: 'Afternoon', text: 'Kashi Vishwanath darshan and a short old-city walk — temples and lanes only, no Sarnath, no yoga, no silk workshop.' },
      { time: 'Evening', text: 'Dashashwamedh Ganga Aarti from a boat on your first evening — the trip\'s single aarti.' },
    ],
    highlights: ['Essentials only', '1 sunrise boat ride', '1 evening aarti', 'No Sarnath'],
    stay: '1 Night',
    group: 'Small Group',
    place: 'Varanasi',
    price: '$149 / person',
    price2: '2 Days - Starting price',
    tiers: 'Standard and Premium tiers available - ask us for your dates.',
    overview:
      'Kashi Discovery is our shortest trip, and it is deliberately small: two days built around the river, the temple and the aarti, with Banarasi food woven through both. It does not try to be everything — Sarnath, yoga and the silk loom are left for the longer journeys, and this package is honest about that. What it does, it does unhurried: one sunrise on the water, one evening of lamps, and the old city on foot in between.\n\nDay 1 is arrival, the old city and the evening aarti. Day 2 is the sunrise boat ride, Kashi Vishwanath Temple and a Banarasi food walk before departure. Hotel, airport pickup and drop, private AC car, English guide, one sunrise boat ride, one evening aarti, meals and personal assistance are included as per the tier you choose.',
    whoFor: [
      'Travellers with only a weekend in Varanasi who want the essentials and nothing rushed',
      'First-time visitors on a short stop between Delhi, Agra or Kolkata',
      'Travellers who know they will come back for Sarnath and yoga another time',
    ],
    includes: [
      'Hotel stay for 1 night, as per your chosen tier',
      'Airport pickup and drop',
      'Private AC car',
      'English-speaking guide',
      'One sunrise boat ride on the Ganges',
      'One evening Ganga Aarti at Dashashwamedh Ghat',
      'Guided Banarasi food walk',
      'Meals as per your chosen tier',
      'Personal assistance',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'Sarnath, yoga and meditation, and silk weaving — not part of this 2-day package',
      'Temple special darshan tickets, donations and personal offerings',
      'Anything not listed in your confirmed tier and booking',
    ],
    tips: [
      'Carry your passport or a clear photo of it for temple entries.',
      'Wear clothes that cover shoulders and knees for temples, and shoes you can slip off easily.',
      'Do not photograph cremations at Manikarnika or Harishchandra Ghat.',
      'Start early - with only 2 days, the sunrise boat ride is the one morning not to miss.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + First Evening Aarti',
        desc: 'Arrive, settle in, and meet the city on foot — lanes, flower sellers and small shrines on the way to the Kashi Vishwanath Corridor. In the evening, watch the Ganga Aarti at Dashashwamedh Ghat from a boat.',
        items: [
          'Airport or station pickup and transfer to your stay',
          'Kashi Vishwanath Corridor and temple darshan, with guide help',
          'Short old city walk through lanes, bazaars and small shrines',
          'Evening Ganga Aarti at Dashashwamedh Ghat from a boat',
        ],
        image: '/images/ganga-aarti.jpg',
      },
      {
        day: 2,
        title: 'Sunrise Boat Ride + Temple + Food + Departure',
        desc: 'Wake before dawn for the trip\'s only sunrise boat ride, then Kashi Vishwanath Temple in the morning and a Banarasi food walk before your departure transfer.',
        items: [
          'Sunrise boat ride on the Ganges past the ghats',
          'Kashi Vishwanath Temple visit with your guide',
          'Guided Banarasi food walk: kachori, lassi, chaat and paan',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/boat-ride.jpg',
      },
    ],
  },
  {
    slug: 'kashi-spiritual',
    id: 'kashi-spiritual',
    days: '3 Days · 2 Nights',
    daysCount: 3,
    tag: 'SPIRITUAL EXPERIENCE • STARTING PRICE',
    title: 'Kashi Spiritual',
    title2: 'Experience',
    fullTitle: 'Kashi Spiritual Experience - 3 Days / 2 Nights',
    feeling: 'Three days: the essentials, plus Sarnath — Kashi and the Buddha\'s first sermon, together.',
    desc: 'Discovery, plus Sarnath. The sunrise boat ride and Kashi Vishwanath, then an afternoon at Sarnath, and two different aartis — Dashashwamedh and the quieter Assi Ghat.',
    image: '/images/ganga-aarti.jpg',
    cats: ['varanasi'],
    popular: true,
    story: [
      { time: 'Morning', text: 'Sunrise boat ride, then Kashi Vishwanath — and on Day 2 the road to Sarnath, which the 2-day trip never reaches.' },
      { time: 'Afternoon', text: 'Sarnath in the afternoon: Dhamek Stupa, monastery ruins and museum — the Buddhist half of this journey.' },
      { time: 'Evening', text: 'Dashashwamedh aarti on Day 1, and the quieter Assi Ghat aarti on Day 2 — two different aartis, two different moods.' },
    ],
    highlights: ['Adds Sarnath', '2 different aartis', 'Standard $179 / Premium $279 / Luxury $449'],
    stay: '2 Nights',
    group: 'Small Group',
    place: 'Varanasi',
    price: '$179 / person',
    price2: '3 Days / 2 Nights - Starting price',
    tiers: 'Standard $179 - Premium $279 - Luxury $449. For 2 guests: Standard $499, Premium $699, Luxury $999.',
    overview:
      'Kashi Spiritual Experience is the 2-day Discovery with one decisive addition: Sarnath. Three days gives you the sunrise boat ride, Kashi Vishwanath Temple and the evening aarti, plus an afternoon at Sarnath, where the Buddha gave his first sermon — Dhamek Stupa, monastery ruins and museum. It is the only 3-day package in our list, and the only one with priced tiers: Standard $179, Premium $279 and Luxury $449 per person; for 2 guests, Standard $499, Premium $699, Luxury $999.\n\nDay 1 is arrival, the old city and the Dashashwamedh aarti. Day 2 is the sunrise boat ride, Kashi Vishwanath Temple and Sarnath in the afternoon, ending at Assi Ghat. Day 3 is neighbourhood temples, a Banarasi food walk and departure. There is no yoga and no silk workshop on this trip — those begin on the 4-day Sacred Kashi.',
    whoFor: [
      'Travellers who want Kashi and Sarnath together in a single short trip',
      'First-time visitors interested in Hindu and Buddhist heritage side by side',
      'Couples choosing a clear tier — Standard, Premium or Luxury — with a set price',
    ],
    includes: [
      'Hotel - Standard 3-star, Premium 4-star, Luxury 5-star',
      'Airport pickup and drop',
      'Private AC car - Premium car for Luxury',
      'English guide - Shared/limited Standard, Private Premium, Private expert Luxury',
      'Sunrise boat ride - Shared Standard, Private Premium, Luxury private Luxury',
      'Ganga Aarti - Standard, Priority assistance Premium, VIP assistance Luxury',
      'Sarnath afternoon visit: Dhamek Stupa, monastery ruins and museum',
      'Assi Ghat evening aarti, in addition to Dashashwamedh',
      'Meals - Breakfast Standard, Breakfast + selected meals Premium, Premium meals Luxury',
      'Personal assistance - Basic Standard, Dedicated Premium, Dedicated concierge Luxury',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'Yoga and meditation, and silk weaving — not part of this 3-day package',
      'Temple special darshan tickets, donations and personal offerings',
      'Anything not listed in your confirmed tier and booking',
    ],
    tips: [
      'Carry your passport or a clear photo of it for temple entries.',
      'Wear clothes that cover shoulders and knees for temples, and shoes you can slip off easily.',
      'Do not photograph cremations at Manikarnika or Harishchandra Ghat.',
      'Sarnath is a half-day here — if you want a full Sarnath day, look at the 5-day Kashi & Sarnath.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + Old City + Dashashwamedh Aarti',
        desc: 'Arrive and walk into the old city at an easy pace — lanes, bazaars and the Kashi Vishwanath Corridor — then the grand Ganga Aarti at Dashashwamedh from a boat.',
        items: [
          'Airport or station pickup and transfer to your stay',
          'Kashi Vishwanath Corridor and temple darshan, with guide help',
          'Old city walk through lanes, bazaars and small shrines',
          'Evening Ganga Aarti at Dashashwamedh Ghat from a boat',
        ],
        image: '/images/ganga-aarti.jpg',
      },
      {
        day: 2,
        title: 'Sunrise Boat Ride + Vishwanath + Sarnath Afternoon',
        desc: 'Dawn on the river, Kashi Vishwanath in the morning, then out to Sarnath for the afternoon — the Dhamek Stupa, monastery ruins and museum — and back for the quieter Assi Ghat aarti.',
        items: [
          'Sunrise boat ride on the Ganges past the ghats',
          'Kashi Vishwanath Temple visit with your guide',
          'Sarnath: Dhamek Stupa, monastery ruins and the Sarnath Museum',
          'Evening aarti at Assi Ghat',
        ],
        image: '/images/sarnath.jpg',
      },
      {
        day: 3,
        title: 'Neighbourhood Temples + Food Walk + Departure',
        desc: 'Your last day belongs to the temples local families visit — Sankat Mochan and Durga — and to Banarasi food, before your departure transfer.',
        items: [
          'Sankat Mochan and Durga Temple visits',
          'Guided Banarasi food walk: kachori, lassi, chaat and paan',
          'Free time by the ghats',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/exp-table.jpg',
      },
    ],
  },
  {
    slug: 'sacred-kashi',
    id: 'sacred-kashi',
    days: '4 Days · 3 Nights',
    daysCount: 4,
    tag: 'TOUR PACKAGE • STARTING PRICE',
    title: 'Sacred Kashi',
    title2: '',
    fullTitle: 'Sacred Kashi - 4 Days',
    feeling: 'Four days to go deeper — yoga at dawn, a full temple day, and a silk loom at work.',
    desc: 'Spiritual, plus yoga & meditation, a dedicated temple day and a silk-weaving workshop. Sarnath moves to a full morning on the last day, with food to finish.',
    image: '/images/journey-3day.jpg',
    cats: ['varanasi'],
    popular: false,
    story: [
      { time: 'Morning', text: 'Yoga and meditation at dawn on Assi Ghat — the first morning that starts in stillness, not on a boat.' },
      { time: 'Afternoon', text: 'A full temple day: Sankat Mochan, Durga, Annapurna and Vishalakshi, then a silk-weaving workshop.' },
      { time: 'Evening', text: 'Three aartis in four days — Dashashwamedh, Assi, and a final evening by the river.' },
    ],
    highlights: ['Adds yoga at dawn', 'Full temple day', 'Silk-weaving workshop', '3 aartis'],
    stay: '3 Nights',
    group: 'Small Group',
    place: 'Varanasi',
    price: '$229 / person',
    price2: '4 Days - Starting price',
    tiers: 'Standard and Premium tiers available - ask us for your dates.',
    overview:
      'Sacred Kashi is the 3-day Spiritual journey with a fourth day used for depth, not repetition. The new layers are yoga and meditation at dawn on Assi Ghat, a full temple day — Sankat Mochan, Durga, Annapurna and Vishalakshi — and a silk-weaving workshop where you watch a Banarasi sari grow thread by thread. Sarnath is still there, on the last morning, before the food walk and departure.\n\nDay 1 is arrival, the old city and the Dashashwamedh aarti. Day 2 is the sunrise boat ride, Kashi Vishwanath Temple and the Assi Ghat aarti. Day 3 is yoga at dawn, the temple day and the silk workshop. Day 4 is Sarnath in the morning, Banarasi food in the afternoon and departure. Hotel, airport pickup and drop, private AC car, English guide, sunrise boat ride, Ganga Aarti, meals and personal assistance are included as per the tier you choose.',
    whoFor: [
      'Travellers who want a slower fourth day for yoga, temples and craft, not more sightseeing',
      'Visitors who want to see silk woven, not just buy it in a shop',
      'Couples and small groups who want Sarnath plus a full temple day in one trip',
    ],
    includes: [
      'Hotel stay for 3 nights, as per your chosen tier',
      'Airport pickup and drop',
      'Private AC car',
      'English-speaking guide',
      'Sunrise boat ride on the Ganges',
      'Evening Ganga Aarti at Dashashwamedh Ghat, plus Assi Ghat aarti',
      'Yoga and meditation session at dawn on Assi Ghat',
      'Full temple day: Sankat Mochan, Durga, Annapurna and Vishalakshi',
      'Banarasi silk-weaving workshop visit',
      'Sarnath morning visit: Dhamek Stupa, monastery ruins and museum',
      'Meals as per your chosen tier',
      'Personal assistance',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'A full Sarnath day — Sarnath is a morning here; the full day is on the 5-day package',
      'Temple special darshan tickets, donations and personal offerings',
      'Anything not listed in your confirmed tier and booking',
    ],
    tips: [
      'Carry your passport or a clear photo of it for temple entries.',
      'Wear clothes that cover shoulders and knees for temples, and shoes you can slip off easily.',
      'Do not photograph cremations at Manikarnika or Harishchandra Ghat.',
      'Bring a light layer for the dawn yoga session — mornings on the ghats are cold in winter.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + Old City + First Aarti',
        desc: 'Arrive, settle in, and walk the old city lanes to the Kashi Vishwanath Corridor, then the grand aarti at Dashashwamedh from a boat.',
        items: [
          'Airport or station pickup and transfer to your stay',
          'Kashi Vishwanath Corridor and temple darshan, with guide help',
          'Old city walk through lanes, bazaars and small shrines',
          'Evening Ganga Aarti at Dashashwamedh Ghat from a boat',
        ],
        image: '/images/preview-day1.jpg',
      },
      {
        day: 2,
        title: 'Sunrise Boat Ride + Vishwanath Temple Morning',
        desc: 'Dawn on the river past the ghats, Kashi Vishwanath in the morning, and the quieter Assi Ghat aarti at dusk — a different mood from Dashashwamedh.',
        items: [
          'Sunrise boat ride on the Ganges past the ghats',
          'Kashi Vishwanath Temple visit with your guide',
          'Old city lanes and bazaars in the afternoon',
          'Evening aarti at Assi Ghat',
        ],
        image: '/images/boat-ride.jpg',
      },
      {
        day: 3,
        title: 'Yoga at Dawn + Temple Day + Silk Loom',
        desc: 'The day that makes this package different: yoga and meditation at dawn on Assi Ghat, a full day of neighbourhood temples, and an afternoon at a silk loom.',
        items: [
          'Yoga and meditation session at dawn on Assi Ghat',
          'Sankat Mochan, Durga, Annapurna and Vishalakshi temples',
          'Banarasi silk-weaving workshop — watch a sari grow thread by thread',
          'Free evening by the ghats',
        ],
        image: '/images/sankat-mochan.jpg',
      },
      {
        day: 4,
        title: 'Sarnath Morning + Banarasi Food + Departure',
        desc: 'A morning at Sarnath — Dhamek Stupa, monastery ruins and museum — then Banarasi food and a slow last walk before departure.',
        items: [
          'Sarnath: Dhamek Stupa, monastery ruins and the Sarnath Museum',
          'Guided Banarasi food walk: kachori, lassi, chaat and paan',
          'Last ghat sitting and free time',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/sarnath.jpg',
      },
    ],
  },
  {
    slug: 'kashi-sarnath',
    id: 'kashi-sarnath',
    days: '5 Days · 4 Nights',
    daysCount: 5,
    tag: 'TOUR PACKAGE • STARTING PRICE',
    title: 'Kashi & Sarnath',
    title2: '',
    fullTitle: 'Kashi & Sarnath - 5 Days',
    feeling: 'Five days, and Sarnath is the headline — a full day there, not a half-day add-on.',
    desc: 'Sacred Kashi, plus a FULL Sarnath day and a slow day by the ghats. Dhamek Stupa, Chaukhandi Stupa, monastery ruins, museum, Wat Thai and quiet meditation time.',
    image: '/images/sarnath.jpg',
    cats: ['varanasi'],
    popular: false,
    story: [
      { time: 'Morning', text: 'Yoga at dawn on two mornings, and a sunrise boat ride — Sarnath is the headline here, not a half-day add-on.' },
      { time: 'Afternoon', text: 'A FULL day at Sarnath: Dhamek Stupa, Chaukhandi Stupa, monastery ruins, museum and Wat Thai, with quiet meditation time.' },
      { time: 'Evening', text: 'A slow day by the ghats with no new sights — time to sit, reflect and return to the river.' },
    ],
    highlights: ['Full Sarnath day', 'Yoga on 2 mornings', 'Slow ghat day', 'Silk workshop included'],
    stay: '4 Nights',
    group: 'Small Group',
    place: 'Varanasi',
    price: '$299 / person',
    price2: '5 Days - Starting price',
    tiers: 'Standard and Premium tiers available - ask us for your dates.',
    overview:
      'Kashi & Sarnath is the 4-day Sacred Kashi with the fifth day used for one thing: Sarnath, properly. Where the 3-day and 4-day trips give Sarnath an afternoon or a morning, this one gives it a full day — Dhamek Stupa, Chaukhandi Stupa, monastery ruins, the museum and Wat Thai, with quiet gardens and time for meditation. The extra day also buys a slow day by the ghats, with no new sights and no hurry.\n\nDay 1 is arrival, the old city and the Dashashwamedh aarti. Day 2 is the sunrise boat ride and Kashi Vishwanath. Day 3 is yoga at dawn, the temple day and the silk workshop. Day 4 is the full Sarnath day. Day 5 is a slow ghat morning, the Banarasi food walk and departure. Hotel, airport pickup and drop, private AC car, English guide, sunrise boat ride, Ganga Aarti, meals and personal assistance are included as per the tier you choose.',
    whoFor: [
      'Travellers who want Sarnath as a full day, not a rushed half-day',
      'Visitors interested in Buddhist heritage as deeply as Hindu Kashi',
      'Travellers who want one slow day built in, with time to sit by the river',
    ],
    includes: [
      'Hotel stay for 4 nights, as per your chosen tier',
      'Airport pickup and drop',
      'Private AC car',
      'English-speaking guide',
      'Sunrise boat ride on the Ganges',
      'Evening Ganga Aarti at Dashashwamedh Ghat, plus Assi Ghat aarti',
      'Yoga and meditation sessions at dawn on Assi Ghat, on two mornings',
      'Full temple day: Sankat Mochan, Durga, Annapurna and Vishalakshi',
      'Banarasi silk-weaving workshop visit',
      'Full Sarnath day: Dhamek Stupa, Chaukhandi Stupa, monastery ruins, museum and Wat Thai',
      'Slow day by the ghats — no new sights, time to reflect',
      'Banarasi food experience',
      'Meals as per your chosen tier',
      'Personal assistance',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'A second sunrise boat ride — that is only on the 7-day package',
      'Temple special darshan tickets, donations and personal offerings',
      'Anything not listed in your confirmed tier and booking',
    ],
    tips: [
      'Carry your passport or a clear photo of it for temple entries.',
      'Wear clothes that cover shoulders and knees for temples, and shoes you can slip off easily.',
      'Do not photograph cremations at Manikarnika or Harishchandra Ghat.',
      'Sarnath is a full day here — wear comfortable shoes and bring water and a hat for the ruins.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + Welcome to Kashi',
        desc: 'Arrive and walk the old city lanes to the Kashi Vishwanath Corridor, then the grand aarti at Dashashwamedh from a boat — the start of five days in one city.',
        items: [
          'Airport or station pickup and transfer to your stay',
          'Kashi Vishwanath Corridor and temple darshan, with guide help',
          'Old city walk through lanes, bazaars and small shrines',
          'Evening Ganga Aarti at Dashashwamedh Ghat from a boat',
        ],
        image: '/images/ganga-aarti.jpg',
      },
      {
        day: 2,
        title: 'Sunrise Boat Ride + Vishwanath + Assi at Dusk',
        desc: 'Dawn on the river, Kashi Vishwanath in the morning, and the quieter Assi Ghat aarti at dusk.',
        items: [
          'Sunrise boat ride on the Ganges past the ghats',
          'Kashi Vishwanath Temple visit with your guide',
          'Old city lanes and bazaars in the afternoon',
          'Evening aarti at Assi Ghat',
        ],
        image: '/images/boat-ride.jpg',
      },
      {
        day: 3,
        title: 'Yoga, Temples & the Silk Loom',
        desc: 'Yoga and meditation at dawn on Assi Ghat, a full day of neighbourhood temples, and an afternoon at a silk loom — the first of two yoga mornings on this trip.',
        items: [
          'Yoga and meditation session at dawn on Assi Ghat',
          'Sankat Mochan, Durga, Annapurna and Vishalakshi temples',
          'Banarasi silk-weaving workshop — watch a sari grow thread by thread',
          'Free evening by the ghats',
        ],
        image: '/images/assi-ghat.jpg',
      },
      {
        day: 4,
        title: 'Sarnath — A Full Day',
        desc: 'The day this package is named for: a full day at Sarnath, where the Buddha gave his first sermon — stupas, ruins, museum and Wat Thai, with quiet gardens and time for meditation.',
        items: [
          'Dhamek Stupa and Chaukhandi Stupa with your guide',
          'Monastery ruins and the Sarnath Museum',
          'Wat Thai and the quiet gardens of Sarnath',
          'Time for reflection and meditation — no rushing back to the city',
        ],
        image: '/images/sarnath.jpg',
      },
      {
        day: 5,
        title: 'Slow Ghat Morning + Banarasi Food + Departure',
        desc: 'No new sights today. A slow morning sitting on the ghats, then the Banarasi food walk, and your departure transfer.',
        items: [
          'Slow morning on the ghats — chai, sitting, photographs',
          'Guided Banarasi food walk: kachori, lassi, chaat and paan',
          'Free time for last shopping or rest',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/food-lassi.jpg',
      },
    ],
  },
  {
    slug: 'complete-spiritual-journey',
    id: 'complete-spiritual-journey',
    days: '7 Days · 6 Nights',
    daysCount: 7,
    tag: 'TOUR PACKAGE • STARTING PRICE',
    title: 'Complete Spiritual',
    title2: 'Journey',
    fullTitle: 'Complete Spiritual Journey - 7 Days',
    feeling: 'A full week: two sunrise boat rides, yoga on three mornings, and a day for food alone.',
    desc: 'Everything above, plus a second sunrise boat ride, yoga on 3 mornings, a dedicated Banarasi food day, a full old-city deep walk and a rest half-day. The complete, unhurried journey.',
    image: '/images/preview-day2.jpg',
    cats: ['varanasi'],
    popular: false,
    story: [
      { time: 'Morning', text: 'Yoga on three mornings and TWO sunrise boat rides — Day 2 and a final one on Day 7.' },
      { time: 'Afternoon', text: 'A dedicated Banarasi food day, a full old-city deep walk through bazaars and heritage houses, and a rest half-day.' },
      { time: 'Evening', text: 'Aarti on five evenings, ending with a farewell aarti and lamps on the river.' },
    ],
    highlights: ['2 sunrise boat rides', 'Yoga on 3 mornings', 'Dedicated food day', 'Rest half-day', '5 aartis'],
    stay: '6 Nights',
    group: 'Small Group',
    place: 'Varanasi',
    price: '$449 / person',
    price2: '7 Days - Starting price',
    tiers: 'Standard and Premium tiers available - ask us for your dates.',
    overview:
      'Complete Spiritual Journey is the full week — the 5-day Kashi & Sarnath with two more days used for depth, not for new cities. The new layers are a second sunrise boat ride on the last morning, yoga on three mornings instead of two, a dedicated Banarasi food day, a full old-city deep walk through bazaars and heritage houses, and a rest half-day with nothing scheduled. It is the only package with all of these together, and the only one that ends with a farewell aarti.\n\nDay 1 is arrival, the old city and the Dashashwamedh aarti. Day 2 is the sunrise boat ride and Kashi Vishwanath. Day 3 is yoga at dawn, the temple day and the silk workshop. Day 4 is the full Sarnath day. Day 5 is the dedicated food day. Day 6 is the old-city deep walk and a rest half-day. Day 7 is a second sunrise boat ride, a farewell aarti and departure. Hotel, airport pickup and drop, private AC car, English guide, sunrise boat rides, Ganga Aarti, meals and personal assistance are included as per the tier you choose.',
    whoFor: [
      'Travellers who can give Varanasi a full week and want to do it properly',
      'Visitors who want yoga, food and the old city given whole days, not squeezed hours',
      'Anyone who prefers slow mornings and one deep experience at a time over a checklist',
    ],
    includes: [
      'Hotel stay for 6 nights, as per your chosen tier',
      'Airport pickup and drop',
      'Private AC car',
      'English-speaking guide',
      'Two sunrise boat rides on the Ganges — Day 2 and Day 7',
      'Evening Ganga Aarti at Dashashwamedh Ghat, plus Assi Ghat aarti, on five evenings',
      'Yoga and meditation sessions at dawn, on three mornings',
      'Full temple day: Sankat Mochan, Durga, Annapurna and Vishalakshi',
      'Banarasi silk-weaving workshop visit',
      'Full Sarnath day: Dhamek Stupa, Chaukhandi Stupa, monastery ruins, museum and Wat Thai',
      'Dedicated Banarasi food day: kachori, lassi, chaat, sweets and paan',
      'Full old-city deep walk: bazaars, heritage houses and hidden shrines',
      'Rest half-day with nothing scheduled',
      'Farewell aarti with lamps on the river',
      'Meals as per your chosen tier',
      'Personal assistance',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'Temple special darshan tickets, donations and personal offerings',
      'Anything not listed in your confirmed tier and booking',
    ],
    tips: [
      'Carry your passport or a clear photo of it for temple entries.',
      'Wear clothes that cover shoulders and knees for temples, and shoes you can slip off easily.',
      'Do not photograph cremations at Manikarnika or Harishchandra Ghat.',
      'Use the rest half-day properly — a full week in Varanasi is best with one afternoon off.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + Your Week Begins',
        desc: 'Arrive and walk the old city lanes to the Kashi Vishwanath Corridor, then the grand aarti at Dashashwamedh from a boat — the start of a full week in Kashi.',
        items: [
          'Airport or station pickup and transfer to your stay',
          'Kashi Vishwanath Corridor and temple darshan, with guide help',
          'Old city walk through lanes, bazaars and small shrines',
          'Evening Ganga Aarti at Dashashwamedh Ghat from a boat',
        ],
        image: '/images/preview-day1.jpg',
      },
      {
        day: 2,
        title: 'First Sunrise Boat Ride + Vishwanath + Assi Aarti',
        desc: 'The first of two sunrise boat rides, Kashi Vishwanath in the morning, and the quieter Assi Ghat aarti at dusk.',
        items: [
          'Sunrise boat ride on the Ganges past the ghats',
          'Kashi Vishwanath Temple visit with your guide',
          'Old city lanes and bazaars in the afternoon',
          'Evening aarti at Assi Ghat',
        ],
        image: '/images/boat-ride.jpg',
      },
      {
        day: 3,
        title: 'Yoga at Dawn + Temple Day + Silk Weaving',
        desc: 'Yoga and meditation at dawn on Assi Ghat, a full day of neighbourhood temples, and an afternoon at a silk loom — the first of three yoga mornings on this trip.',
        items: [
          'Yoga and meditation session at dawn on Assi Ghat',
          'Sankat Mochan, Durga, Annapurna and Vishalakshi temples',
          'Banarasi silk-weaving workshop — watch a sari grow thread by thread',
          'Free evening by the ghats',
        ],
        image: '/images/sankat-mochan.jpg',
      },
      {
        day: 4,
        title: 'Sarnath — A Full Day, Unhurried',
        desc: 'A full day at Sarnath, where the Buddha gave his first sermon — stupas, ruins, museum and Wat Thai, with quiet gardens and time for meditation.',
        items: [
          'Dhamek Stupa and Chaukhandi Stupa with your guide',
          'Monastery ruins and the Sarnath Museum',
          'Wat Thai and the quiet gardens of Sarnath',
          'Time for reflection and meditation — no rushing back to the city',
        ],
        image: '/images/sarnath.jpg',
      },
      {
        day: 5,
        title: 'Banarasi Food — A Whole Day',
        desc: 'A day given to food alone: breakfast kachori and sabzi, a market walk, lassi in a clay cup, chaat in the afternoon, sweets, and paan to finish.',
        items: [
          'Breakfast kachori-sabzi and jalebi with your guide',
          'Local market walk and kitchen stories',
          'Thick lassi, chaat and seasonal sweets',
          'Banarasi paan to finish, and the evening aarti',
        ],
        image: '/images/exp-table.jpg',
      },
      {
        day: 6,
        title: 'Old-City Deep Walk + Rest Half-Day',
        desc: 'A full guided walk through the old city — bazaars, heritage houses, hidden shrines and workshops — then a rest half-day with nothing scheduled.',
        items: [
          'Guided old-city deep walk: bazaars, heritage houses and hidden shrines',
          'Silk, brass and sweet shops with your local host',
          'Rest half-day — sit on the ghats, read, or simply do nothing',
          'Evening Ganga Aarti at Dashashwamedh Ghat',
        ],
        image: '/images/old-city.jpg',
      },
      {
        day: 7,
        title: 'Second Sunrise Boat Ride + Farewell + Departure',
        desc: 'One last sunrise on the river — the second boat ride of the week — a quiet morning on the ghats, a farewell aarti, and your departure transfer.',
        items: [
          'Second sunrise boat ride on the Ganges',
          'Quiet morning on the ghats',
          'Farewell aarti with lamps on the river',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/ghat-sunrise.jpg',
      },
    ],
  },
]

export function getJourney(slug: string) {
  return journeys.find((j) => j.slug === slug)
}
