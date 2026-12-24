export type AboutCard = {
  slug: string
  kind: 'value' | 'people'
  eyebrow: string
  title: string
  desc: string
  image: string
  story: string[]
  expect: string[]
  tips: string[]
}

export const aboutValues: AboutCard[] = [
  {
    slug: 'local-guides',
    kind: 'value',
    eyebrow: 'HOW WE TRAVEL',
    title: 'Local guides from Varanasi',
    desc: 'Every walk, boat ride and temple visit is led by someone born and raised here.',
    image: '/images/evening-ghat.jpg',
    story: [
      'If you have travelled in India before, you may know the feeling: a guide reciting dates at a monument, then hurrying you to the next stop. Varanasi does not work like that, and neither do we. Our guides grew up swimming off these ghats, buying flowers for their mothers in the same lanes you will walk, and hearing the temple bells from their own rooftops. When they explain a ritual, they are not reading from a script — they are telling you what their family has done for generations.',
      'That local knowledge matters most in the moments no guidebook can plan. Which lane is flooded after rain, which chai stall the boatmen trust, when a temple courtyard will be quiet, how to greet a priest respectfully, where to stand so you can see the aarti without being in anyone\'s way — a person from Varanasi knows these things the way you know your own neighbourhood at home.',
      'For a visitor from outside India, that also means honest translation, in every sense. Your guide will explain what you are seeing in plain English, answer the questions you might feel awkward asking a stranger — about cremation on the ghats, about caste, about why people bathe in the river — and help you take part respectfully instead of only watching from a distance.',
    ],
    expect: [
      'A guide who lives in Varanasi and knows the ghats, galis and temples from daily life, not from a training manual.',
      'Stories and context in clear English, with time for your questions at every stop.',
      'Practical help along the way — rickshaws, chai stops, washrooms, and finding your way back to your hotel.',
      'Introductions to local people where it is welcome: boatmen, flower sellers, weavers and priests.',
      'A route adjusted to you — your interests, your walking pace and how much you want to see.',
    ],
    tips: [
      'Tell your guide what fascinates you — history, religion, food, photography — and the walk will bend towards it.',
      'Ask before photographing people, especially during rituals; your guide will happily ask on your behalf in Hindi.',
      'Carry small cash notes for chai, flowers and boat tips; many small vendors cannot take cards.',
      'Wear shoes you can slip off easily, as you will remove them at temples and homes.',
    ],
  },
  {
    slug: 'small-groups',
    kind: 'value',
    eyebrow: 'HOW WE TRAVEL',
    title: 'Small groups max 8',
    desc: 'We keep our groups intimate so you can listen, ask and truly connect.',
    image: '/images/food-lassi.jpg',
    story: [
      'Varanasi\'s old city was built for people on foot, centuries before tour buses. Its lanes are sometimes barely wider than your shoulders, its temple courtyards are shared with worshippers, and its most beautiful moments — a lamp being lit, a prayer being whispered — are quiet ones. A group of thirty cannot enter that world; it can only look at it from outside. That is why we never take more than eight guests together.',
      'With a small group, everything changes. You can hear your guide without a microphone. You can stop because something caught your eye — a wrestler\'s akhara, a blue doorway, the smell of roasting peanuts — without holding up a crowd. You can sit in a tiny lassi shop that seats six, step into a weaver\'s workshop without filling it, and stand close enough at the aarti to feel the heat of the lamps.',
      'It also changes the people you meet. Locals open up to a handful of curious visitors in a way they never do to a large tour party. Conversations happen. Chai gets offered. For many of our guests from abroad, those unscripted conversations — not the famous sights — are what they write home about.',
    ],
    expect: [
      'Never more than eight guests on a walk, boat ride or temple visit.',
      'A pace set by the group, with room to stop, sit and look properly.',
      'Entry into small places a big group could not visit — family workshops, tiny eateries, quiet courtyards.',
      'A guide who learns your names and what you are interested in.',
      'Fellow travellers who chose slow, thoughtful travel, just like you.',
    ],
    tips: [
      'Book early in the busy season (roughly October to March), as small groups fill quickly.',
      'If you prefer, ask about a private walk — it is often the best choice for photographers and families.',
      'Stay close in crowded lanes and let your guide lead; the galis are a maze even for locals.',
      'Bring a small daypack rather than a large bag, so narrow lanes and boats stay comfortable.',
    ],
  },
  {
    slug: 'no-rushing',
    kind: 'value',
    eyebrow: 'HOW WE TRAVEL',
    title: 'No rushing',
    desc: 'Sunrises, aartis, long conversations and unplanned moments. We leave space for the city to reveal itself.',
    image: '/images/mirzapur.jpg',
    story: [
      'Many visitors give Varanasi a single rushed day: sunrise boat, one temple, a photograph of the aarti, and out. They leave having seen the city and understood almost nothing of it. Varanasi is one of the oldest continuously lived-in cities on earth, and its rhythm is set by the river — dawn bathing, morning prayers, slow afternoons, lamps at dusk. To feel it, you have to move at its speed, not yours.',
      'So we build breathing room into every plan. If the sunrise over the Ganges is beautiful, we stay on the water a little longer. If a conversation with a boatman turns interesting, we do not cut it short for a timetable. If you need to sit on the ghat steps with a chai and simply watch the city wake up, that is not wasted time — in Varanasi, that is the experience.',
      'For travellers coming from fast-paced lives abroad, this is often the hardest and most rewarding part. The city will show you things no itinerary can promise — a wedding procession turning a corner, a sadhu feeding the pigeons, mist lifting off the river — but only if you are still there, unhurried, when they happen.',
    ],
    expect: [
      'Itineraries with space between experiences, not back-to-back sightseeing.',
      'Sunrise and evening aarti watched in full, never cut short to reach the next stop.',
      'Time to sit, drink chai, take photographs and ask questions.',
      'Flexibility on the day — if something wonderful is happening, we stay for it.',
      'Honest advice on how many days Varanasi really needs, even if that means a slower plan.',
    ],
    tips: [
      'Give Varanasi at least two to three days if you can; one day only scratches the surface.',
      'Start early and rest in the afternoon heat, the way the city itself does.',
      'Do not try to see every ghat and temple — choose a few and experience them properly.',
      'Leave one morning or evening completely unplanned. It is often the part guests remember most.',
    ],
  },
  {
    slug: 'no-commission-shops',
    kind: 'value',
    eyebrow: 'HOW WE TRAVEL',
    title: 'No commission shops',
    desc: 'No forced shopping stops. Just honest experiences, chosen for meaning — not margin.',
    image: '/images/lucknow.jpg',
    story: [
      'If you have toured in India, you may have experienced the quiet detour: the carpet shop, the jewellery showroom, the \'factory outlet\' that was never on your itinerary, where the guide earns a commission on whatever you buy. It wastes your time, puts you under pressure, and turns a day of discovery into a sales pitch. We simply do not do it.',
      'Every stop on a Soul of Kashi experience is there because it means something — a weaver\'s family workshop where you watch Banarasi silk being made by hand, a flower market at dawn, a sweet shop locals queue at. If you fall in love with a saree or a brass lamp and want to buy it, we will help you understand quality and a fair price, and the choice will be entirely yours.',
      'This honesty protects everyone. You can relax and enjoy meeting artisans without wondering what the catch is. The weavers and craftspeople we visit are paid fairly for their time and demonstrations, not dependent on pressuring you into a purchase. And we earn our living from guiding you well — which is exactly as it should be.',
    ],
    expect: [
      'No unplanned shopping stops and no pressure to buy anything, ever.',
      'Visits to artisans chosen for their craft, where watching and learning come first.',
      'Honest guidance on quality and fair prices if you do choose to shop.',
      'Clear pricing for your experience, agreed before you travel.',
      'Recommendations based on what locals trust, not on who pays a commission.',
    ],
    tips: [
      'If you want to buy silk, ask to see the loom and the reverse side of the fabric — real handloom work shows itself there.',
      'Bargaining is normal in markets, but keep it friendly; a fair price leaves both sides smiling.',
      'Carry cash for small purchases, and ask about shipping before buying anything large or fragile.',
      'Tell us if shopping is a priority and we will plan proper time for it — openly, on your terms.',
    ],
  },
]

export const aboutCards: AboutCard[] = [...aboutValues]
