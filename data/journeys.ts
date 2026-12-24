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
  stay: string
  group: string
  place: string
  overview: string
  whoFor: string[]
  includes: string[]
  notIncludes: string[]
  tips: string[]
  daysPlan: JourneyDay[]
}

export const journeys: Journey[] = [
  {
    slug: '2-day',
    id: '2-day',
    days: '2 DAYS',
    daysCount: 2,
    tag: 'FOR FIRST-TIME VISITORS',
    title: '2-Day',
    title2: 'First Taste',
    fullTitle: '2-Day - first taste of Varanasi',
    feeling: 'The river at dawn, the Aarti at dusk, the old city in between.',
    desc: 'A gentle introduction to Varanasi — its river, temples and timeless evening rituals.',
    image: '/images/journey-2day.jpg',
    cats: ['varanasi'],
    popular: false,
    story: [
      { time: 'Morning', text: 'Sunrise boat ride, Assi & Dashashwamedh Ghat walk, filter coffee & kachori.' },
      { time: 'Afternoon', text: 'Kashi Vishwanath Darshan, old city lanes, bazaars, Banarasi silk & spiritual lores.' },
      { time: 'Evening', text: 'Ganga Aarti at Dashashwamedh, river diyas, peaceful ghat time.' },
    ],
    stay: '1 Night Stay',
    group: 'Small Group',
    place: 'Varanasi',
    overview:
      'If this is your first visit to India, Varanasi — also called Kashi or Banaras — can feel intense at first: narrow lanes, temple bells, crowds, cows, boats and a river that is worshipped as a goddess. This short journey is designed to make that first encounter gentle and clear. A local guide stays with you, explains what you are seeing in simple English, and paces the day so you are never just pushed through a crowd. You will learn the words you will hear again and again: a ghat is the wide stone steps down to the Ganga, darshan means seeing and being seen by the deity inside a temple, and aarti is the fire ceremony offered to the river at dusk.\n\nIn two days you see the city at its two most beautiful hours — firelight on the water in the evening and soft sunrise from a boat the next morning — with the old city, Kashi Vishwanath Temple and the quiet Buddhist site of Sarnath in between. There is time to sit, ask questions, taste kachori and lassi, and understand why pilgrims have come here for thousands of years, without needing any prior knowledge of Hinduism. Dress modestly for temples, expect to remove your shoes, and treat the cremation ghats you pass by boat with quiet respect and no photography. Everything else, we will guide you through.',
    whoFor: [
      'First-time visitors to India who want Varanasi explained calmly, not rushed',
      'Travellers with only a weekend or a short stop between Delhi, Agra or Kolkata',
      'Couples and small groups who want the sunrise boat and evening aarti done well',
      'Anyone curious about Hindu rituals but unsure about temple etiquette on their own',
    ],
    includes: [
      'Local English-speaking guide for the planned sightseeing',
      'Airport or railway station pickup and drop as confirmed in your booking',
      'Sunrise boat ride on the Ganga and evening aarti viewing as per the day plan',
      'Old city and ghat walks with temple etiquette explained before you enter',
      'Sarnath visit with the stupa and museum as per the day plan',
      'Help with temple queues, shoe counters, lockers and local transport during the tour',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'Hotel stay and meals, unless confirmed in writing in your booking',
      'Temple special darshan tickets, donations and personal offerings',
      'Camera fees, shopping and personal expenses',
      'Anything not listed in the day plan for your confirmed dates',
    ],
    tips: [
      'Carry your passport or a clear photo of it — some temple and museum entries ask for ID, especially for foreign visitors.',
      'Wear clothes that cover shoulders and knees for temples, and shoes you can slip off easily; socks help on warm stone.',
      'Leave bags, phones, leather items and electronics with the guide or in the locker before Kashi Vishwanath — rules are strict and queues move faster without them.',
      'Do not photograph cremations or grieving families at Manikarnika or Harishchandra Ghat; your guide will tell you where photos are welcome.',
      'Start early and rest in the afternoon heat — Varanasi is at its best before 9 am and after sunset.',
      'Drink bottled or filtered water, and try street food at the busy, guide-recommended stalls rather than at random.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + Old Varanasi + Evening Aarti',
        desc: 'Your first day is about arriving softly. After pickup and a chance to freshen up, your guide walks you into the old city at an easy pace — lanes barely wider than your shoulders, sweet shops, flower sellers, tiny shrines and the great Kashi Vishwanath Corridor opening suddenly towards the river. We explain the temple visit before you join the queue: where shoes and phones go, what darshan means, and why Shiva as Vishwanath, Lord of the Universe, draws pilgrims from every corner of India. As the light fades we move to the water. From a boat facing Dashashwamedh Ghat you watch priests raise tiered fire lamps to Mother Ganga while bells, conches and chanting roll across the river — the moment most first-time visitors say Varanasi finally made sense.',
        items: [
          'Airport or station pickup and transfer to your stay, with time to rest and freshen up',
          'Kashi Vishwanath Corridor and temple darshan, with etiquette, lockers and queue help from your guide',
          'Old city walk through lanes, bazaars and small shrines, with the stories behind them',
          'Tea or coffee break and a first taste of Banarasi snacks',
          'Ganga Aarti at Dashashwamedh Ghat watched from a boat, with diyas floated on the river',
          'Slow walk back along the lit ghats and drop at your stay',
        ],
        image: '/images/preview-day1.jpg',
      },
      {
        day: 2,
        title: 'Sunrise + Sarnath + Ghats',
        desc: 'Wake before dawn — it is worth it. In the blue half-light you board a boat and drift past the 84 ghats as the city wakes: bathers, yoga on the steps, temple bells and the sun rising over the far bank. Your guide points out Assi, Dashashwamedh, Manikarnika and the palaces between them, and explains the cremation ghats respectfully from the water. After breakfast we drive to Sarnath, where the Buddha gave his first sermon after enlightenment. The great Dhamek Stupa, monastery ruins and museum offer a calm, green contrast to the old city. The day closes back at the river with the gentler Assi Ghat aarti before your departure transfer.',
        items: [
          'Pre-dawn sunrise boat ride past the ghats, from Assi towards Manikarnika and back',
          'Breakfast by the river — kachori, jalebi and chai with your guide',
          'Sarnath: Dhamek Stupa, Chaukhandi Stupa, monastery ruins and the Sarnath Museum',
          'BHU campus and New Vishwanath Temple, and Ramnagar Fort across the river if time allows',
          'Evening aarti at Assi Ghat, quieter and more local than Dashashwamedh',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/preview-day2.jpg',
      },
    ],
  },
  {
    slug: '3-day',
    id: '3-day',
    days: '3 DAYS',
    daysCount: 3,
    tag: 'MOST LOVED • COMPLETE VARANASI',
    title: '3-Day',
    title2: 'Complete',
    fullTitle: '3-Day - The Complete Varanasi',
    feeling: 'Slow mornings, Sarnath silence, food, temples, river every day.',
    desc: 'The full Varanasi experience — dawns on the river, sacred temples and the living soul of Kashi.',
    image: '/images/journey-3day.jpg',
    cats: ['varanasi'],
    popular: true,
    story: [
      { time: 'Morning', text: 'Dawn boat to Manikarnika & Harishchandra, sunrise over the ghats, breakfast by the river.' },
      { time: 'Afternoon', text: 'Kashi Vishwanath, Annapurna & Vishalakshi, bazaars, Banarasi weave stories.' },
      { time: 'Evening', text: 'Grand Ganga Aarti, evening aarti boat & time for reflection.' },
    ],
    stay: '2 Nights Stay',
    group: 'Small Group',
    place: 'Varanasi Deep Dive',
    overview:
      'Three days is the sweet spot for Varanasi, and it is why this is our most loved journey. Two days shows you the highlights; three days lets the city slow down around you. You return to the river more than once — aarti by firelight, sunrise by boat, an unhurried evening at Assi Ghat — and repetition is how Kashi works on a visitor. Foreign travellers often arrive expecting only temples and leave talking about breakfast kachori, silk weavers at their looms, the silence of Sarnath, and a guide who became the person who explained India to them.\n\nThe plan balances the sacred and the everyday. Kashi Vishwanath, Annapurna and Vishalakshi temples come with clear guidance on dress, queues, lockers and what darshan actually involves, so you can be present instead of anxious. Sarnath adds the Buddhist chapter of the story, where the Buddha first taught. A food walk and a fixed-price silk visit show you the living, working city — and how to enjoy it without bargaining stress. Afternoons keep breathing room for rest, because Varanasi rewards early mornings and late evenings far more than midday sightseeing.',
    whoFor: [
      'First-time visitors who can give Varanasi three days and want to do it properly',
      'Travellers interested in Hindu and Buddhist heritage together — Kashi and Sarnath',
      'Food lovers who want a guided kachori, lassi, chaat and paan walk',
      'Anyone who prefers slow mornings and one deep experience at a time over a checklist',
    ],
    includes: [
      'Local English-speaking guide across the three days as per the day plan',
      'Airport or railway station pickup and drop as confirmed in your booking',
      'Sunrise boat ride and evening aarti boat as per the day plan',
      'Temple visits with etiquette briefing, locker and queue assistance',
      'Sarnath, BHU and Ramnagar Fort sightseeing as per the day plan',
      'Guided food walk and a fixed-price Banarasi silk weaving visit',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'Hotel stay and meals, unless confirmed in writing in your booking',
      'Food and drinks bought during the food walk, unless confirmed otherwise',
      'Temple special darshan tickets, donations and personal offerings',
      'Shopping, camera fees and personal expenses',
    ],
    tips: [
      'Keep one early night before the sunrise boat — the 5 am start is the best hour of the whole trip.',
      'Carry small cash in rupees for snacks, flowers, shoe counters and tips; cards are not accepted everywhere in the old city.',
      'For temples: covered shoulders and knees, easy slip-off shoes, and no bags, phones or leather inside Kashi Vishwanath.',
      'Ask before photographing people, priests or rituals up close, and never photograph cremations.',
      'Silk shopping is fixed-price on this journey — take your time, watch the loom first, and buy only if you love it.',
      'Tell your guide about spice tolerance before the food walk; Banarasi chaat can be adjusted, but only if we know.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Arrival + Old Varanasi + Evening Aarti',
        desc: 'Arrive, settle in, and meet the city the way pilgrims have for centuries — on foot, through the lanes. Your guide leads you past flower markets and sweet shops to the Kashi Vishwanath Corridor, explaining the twelve Jyotirlingas and why this Shiva temple sits at the heart of the Hindu world. After darshan there is time in the bazaars around the temple, where brass, rudraksha, silk and temple offerings crowd every shelf. In the evening we take to the water for the grand Ganga Aarti at Dashashwamedh: seven priests, fire, bells and hundreds of lamps reflected in the river, watched from a boat with space to simply sit with it.',
        items: [
          'Airport or station pickup, transfer to your stay and time to freshen up',
          'Kashi Vishwanath Corridor and darshan, with Annapurna and Vishalakshi temples nearby',
          'Old city walk: lanes, bazaars, small shrines and everyday Banarasi life',
          'Introduction to Banarasi silk and the weavers behind it',
          'Grand Ganga Aarti at Dashashwamedh Ghat from a boat, with floating diyas',
          'Evening ghat walk and drop at your stay',
        ],
        image: '/images/ganga-aarti.jpg',
      },
      {
        day: 2,
        title: 'Sunrise + Sarnath + Ghats',
        desc: 'The classic Varanasi morning, done slowly. Your boat leaves in the dark and drifts the full sweep of the ghats as the sky turns gold — bathers, wrestlers, yoga, washing, prayer and palace facades, with Manikarnika and Harishchandra explained quietly and respectfully from the river. Breakfast follows by the water. Then Sarnath: the place where, 2,500 years ago, the Buddha gave his first sermon. The Dhamek Stupa, excavated monasteries and the museum with the Lion Capital of Ashoka give the day its stillness. BHU and Ramnagar Fort round out the afternoon before the softer Assi Ghat aarti at dusk.',
        items: [
          'Dawn boat ride past Manikarnika and Harishchandra Ghats at sunrise',
          'Riverside breakfast and a walk along the morning ghats',
          'Sarnath Stupa, monastery ruins and Sarnath Museum with your guide',
          'BHU campus, New Vishwanath Temple and Bharat Kala Bhavan area',
          'Ramnagar Fort across the Ganga, home of the former Maharaja of Banaras',
          'Assi Ghat evening aarti and free time by the river',
        ],
        image: '/images/boat-ride.jpg',
      },
      {
        day: 3,
        title: 'Temples + Food Walk + Departure',
        desc: 'Your last day belongs to the neighbourhood temples and the tastes of Banaras. Sankat Mochan, the Hanuman temple where monkeys are honoured guests, and the red Durga Temple show you the devotional life of local families rather than only the great pilgrim sites. Then we eat our way through the old city — crisp kachori with spicy sabzi, thick malaiyo in season, sweet lassi in a clay cup, chaat, and a Banarasi paan to finish, each stop chosen for hygiene and flavour. A fixed-price silk visit lets you see a loom at work and shop without pressure before your departure transfer.',
        items: [
          'Sankat Mochan Hanuman Temple and Durga Temple with your guide',
          'Guided food walk: kachori, sabzi, lassi, chaat, sweets and Banarasi paan',
          'Banarasi silk weaving visit and fixed-price shopping, no bargaining needed',
          'Free time for last ghat sitting, souvenirs or rest at your stay',
          'Airport or station drop for your onward journey',
        ],
        image: '/images/preview-day3.jpg',
      },
    ],
  },
  {
    slug: '5-day',
    id: '5-day',
    days: '5 DAYS',
    daysCount: 5,
    tag: 'MULTI-CITY • SACRED TRAIL',
    title: '5-Day',
    title2: 'Varanasi Ayodhya Lucknow',
    fullTitle: '5-Day — Varanasi, Ayodhya & Lucknow',
    feeling: 'From the sacred river to Ram Mandir, to the royal city of Lucknow.',
    desc: 'A deeper pilgrimage — from the ghats of Varanasi to Ram Janmabhoomi in Ayodhya and the heritage of Lucknow.',
    image: '/images/journey-5day.jpg',
    cats: ['ayodhya', 'multi'],
    popular: false,
    story: [
      { time: 'Morning', text: 'Sunrise boat in Varanasi & Sarnath’s calm, departure to Ayodhya.' },
      { time: 'Afternoon', text: 'Ayodhya — Ram Mandir Darshan, Hanuman Garhi & Sarayu aarti.' },
      { time: 'Evening', text: 'Lucknow heritage walk, Awadhi cuisine & old city lights.' },
    ],
    stay: '4 Nights Stay',
    group: 'Small Group',
    place: 'Varanasi • Ayodhya • Lucknow',
    overview:
      'This five-day trail connects three cities that together tell a large part of India’s story. Varanasi is Shiva’s city of light on the Ganga. Ayodhya, on the Sarayu river, is the birthplace of Lord Ram and home to the grand new Ram Mandir. Lucknow, capital of the Nawabs of Awadh, adds Mughal-era architecture, refined Urdu culture and some of the most famous food in India. For a foreign visitor it is a rare chance to see living Hindu pilgrimage, Buddhist Sarnath and Nawabi heritage in one continuous, guided journey instead of three separate, confusing trips.\n\nWe handle the parts that usually exhaust independent travellers: intercity drives, temple queues and locker rules, what to wear, where photography is allowed, and how each ritual fits into the larger story. Days still keep a human pace — early river mornings in Varanasi, a full unhurried day in Ayodhya, and Lucknow explored through its imambaras, old lanes and kebab houses. Expect long, comfortable drives between cities with stops, simple explanations of Ramayana and Awadh history along the way, and evenings that end by a river or over a memorable meal.',
    whoFor: [
      'Travellers who want more than Varanasi and have five days for Uttar Pradesh',
      'Visitors drawn to the Ramayana trail and the new Ram Mandir in Ayodhya',
      'History and food lovers who want Lucknow’s Nawabi heritage and Awadhi cuisine',
      'Families and small groups who want intercity travel, guides and queues handled for them',
    ],
    includes: [
      'Local English-speaking guide for sightseeing as per the day plan',
      'Airport or railway station pickup in Varanasi and drop in Lucknow as confirmed in your booking',
      'Intercity transfers between Varanasi, Ayodhya and Lucknow as per the day plan',
      'Sunrise boat ride and evening aarti in Varanasi, and Sarayu aarti in Ayodhya',
      'Temple visits with etiquette briefing, locker and queue assistance',
      'Lucknow heritage sightseeing and a guided introduction to Awadhi food',
    ],
    notIncludes: [
      'Flights, trains and travel insurance',
      'Hotel stays and meals, unless confirmed in writing in your booking',
      'Temple special darshan or sugam darshan tickets, donations and offerings',
      'Entry tickets where not confirmed, camera fees and personal expenses',
      'Shopping and anything not listed in the day plan for your confirmed dates',
    ],
    tips: [
      'Ayodhya has strict temple security: carry your passport or ID, travel light, and leave phones, bags and electronics in the locker before Ram Mandir darshan.',
      'Intercity drives are long — keep water, a light layer for air-conditioning and any medicines in your day bag, not in the boot.',
      'Dress modestly in all three cities; covered shoulders and knees work for temples, mosques and imambaras alike.',
      'Lucknow food is rich and meat-forward; tell us early if you are vegetarian so we plan the right legendary stops.',
      'Photography rules change by temple and by day — always check with your guide before raising a camera.',
      'Keep the last day flexible around your Lucknow departure time; tell us your flight or train when you book.',
    ],
    daysPlan: [
      {
        day: 1,
        title: 'Varanasi Arrival + Aarti',
        desc: 'Begin where the trail begins: on the ghats of Varanasi. After pickup and rest, your guide walks you through the old city lanes to the Kashi Vishwanath area, setting the scene for everything that follows — Shiva’s city, the Ganga as goddess, and why pilgrims believe this riverbank is the centre of the world. As evening falls we board a boat for the Ganga Aarti at Dashashwamedh, fire lamps circling in unison while the river carries a thousand small diyas downstream. It is the right first night: beautiful, moving, and fully explained.',
        items: [
          'Airport or station pickup in Varanasi and transfer to your stay',
          'Old city walk: lanes, bazaars, shrines and the Kashi Vishwanath Corridor area',
          'Introduction to Kashi, the Ganga and the rituals you will see all week',
          'Evening Ganga Aarti at Dashashwamedh Ghat, watched from a boat',
          'Dinner suggestions near Assi Ghat and drop at your stay',
        ],
        image: '/images/evening-ghat.jpg',
      },
      {
        day: 2,
        title: 'Sunrise + Sarnath',
        desc: 'A dawn boat ride shows you Varanasi waking along its 84 ghats — bathers, prayers, yoga and golden light on palace walls — with the cremation ghats explained respectfully from the water. After breakfast, Sarnath offers the Buddhist counterpoint: the Dhamek Stupa marking the Buddha’s first sermon, monastery ruins and a museum holding the Lion Capital that became India’s national emblem. The afternoon takes in BHU’s green campus and Ramnagar Fort across the river, with free time by the ghats before dinner.',
        items: [
          'Sunrise boat ride along the ghats in the early morning light',
          'Breakfast by the river and a morning ghat walk',
          'Sarnath: Dhamek Stupa, Chaukhandi Stupa, ruins and museum',
          'BHU campus and New Vishwanath Temple',
          'Ramnagar Fort across the Ganga and free evening at Assi Ghat',
        ],
        image: '/images/sarnath.jpg',
      },
      {
        day: 3,
        title: 'Temples + Food Walk',
        desc: 'A day inside Banarasi daily life. Neighbourhood temples such as Sankat Mochan and Durga Temple show devotion as families here actually practise it, and your guide explains the small rituals — tilak, prasad, aarti bells — that visitors usually only watch from outside. Then the famous food walk: kachori and sabzi, lassi in a clay cup, chaat, sweets and paan, at stalls chosen for taste and hygiene. A silk weaving visit shows a Banarasi saree being born on a handloom, with fixed-price shopping and no pressure. Rest early; tomorrow the trail moves to Ayodhya.',
        items: [
          'Sankat Mochan and Durga Temple visits with your guide',
          'Guided Banarasi food walk: kachori, lassi, chaat, sweets and paan',
          'Banarasi silk weaving at a handloom and fixed-price shopping',
          'Free time for the ghats, rest or last Varanasi shopping',
          'Early night before the drive to Ayodhya',
        ],
        image: '/images/silk-weaving.jpg',
      },
      {
        day: 4,
        title: 'Ayodhya Day Trip',
        desc: 'Drive to Ayodhya, the city of Lord Ram on the banks of the Sarayu. Your guide tells the Ramayana as you travel, so the darshan that follows carries its full meaning. At the grand Ram Mandir, built at Ram Janmabhoomi, we manage lockers, security and queues and prepare you for what you will see inside. Hanuman Garhi, the fortress-temple of Ram’s greatest devotee, and Kanak Bhawan follow, and the day ends where Ayodhya gathers each evening: the Sarayu aarti, lamps offered to the river as the sky darkens. Stay overnight in Ayodhya or continue as confirmed in your booking.',
        items: [
          'Morning drive from Varanasi to Ayodhya with the Ramayana story en route',
          'Ram Mandir darshan at Ram Janmabhoomi, with locker and queue assistance',
          'Hanuman Garhi temple and Kanak Bhawan',
          'Walk along the Sarayu riverfront and its ghats',
          'Evening Sarayu aarti and overnight as confirmed in your booking',
        ],
        image: '/images/ayodhya.jpg',
      },
      {
        day: 5,
        title: 'Lucknow + Departure',
        desc: 'The trail ends in Lucknow, city of the Nawabs, where the mood shifts from pilgrimage to courtly grace. The vast Bara Imambara and its famous labyrinth, the Rumi Darwaza gateway and the British Residency ruins tell the story of Awadh’s rise and the uprising of 1857. Old city lanes lead to the food Lucknow is legendary for — melt-in-the-mouth kebabs, biryani, sheermal and kulfi — with vegetarian alternatives planned if you prefer. We finish with a transfer to Lucknow airport or station, timed to your departure.',
        items: [
          'Drive to Lucknow and heritage sightseeing on arrival',
          'Bara Imambara and Bhool Bhulaiya labyrinth with your guide',
          'Rumi Darwaza, Chota Imambara area and old city lanes',
          'The Residency ruins and the story of 1857',
          'Awadhi kebab or vegetarian heritage lunch in the old city',
          'Airport or station drop in Lucknow for your onward journey',
        ],
        image: '/images/lucknow.jpg',
      },
    ],
  },
]

export function getJourney(slug: string) {
  return journeys.find((j) => j.slug === slug)
}
