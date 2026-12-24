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
      'Every stop on a Ganga Soul experience is there because it means something — a weaver\'s family workshop where you watch Banarasi silk being made by hand, a flower market at dawn, a sweet shop locals queue at. If you fall in love with a saree or a brass lamp and want to buy it, we will help you understand quality and a fair price, and the choice will be entirely yours.',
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

export const aboutPeople: AboutCard[] = [
  {
    slug: 'our-guides',
    kind: 'people',
    eyebrow: 'OUR GUIDES',
    title: 'Storytellers of the ghats',
    desc: 'Decades of walking these steps, sharing what Varanasi means.',
    image: '/images/about-guides.jpg',
    story: [
      'Our guides did not learn Varanasi from books. They learned it the way the city teaches everyone who grows up here: by walking it. As children they ran down the ghat steps before school, watched their grandfathers offer water to the rising sun, and heard the stories of Shiva and the Ganges told as family history, not mythology. That upbringing is what they bring to every walk.',
      'A good guide in Varanasi is part storyteller, part translator, part host. Ours will tell you why the city is called Kashi, the city of light, and why Hindus believe dying here brings liberation — and then, five minutes later, point out where the best kachori in the old city is fried. They move easily between the sacred and the everyday, because in Varanasi the two are never separate.',
      'For guests from outside India, that companionship makes a real difference. The city can be intense — the crowds, the noise, the cremation ghats, the sheer age of everything. Walking it with someone who loves it, and who can explain what you are seeing with warmth and honesty, turns overwhelm into understanding.',
    ],
    expect: [
      'Guides born and raised in Varanasi, with years of walking its ghats and lanes.',
      'Clear English, honest answers and stories you will not find in a guidebook.',
      'Help with everything practical, from rickshaws to restaurant choices.',
      'Respectful guidance at temples and rituals, so you always know what to do.',
      'A host who treats you as a guest of the city, not a customer on a tour.',
    ],
    tips: [
      'Share your interests and any mobility concerns before the walk, so the route suits you.',
      'Ask the \'silly\' questions — they are usually the best ones, and our guides love them.',
      'Early morning walks are cooler, quieter and the most atmospheric.',
      'A small tip at the end is appreciated if you enjoyed your time, but never expected or demanded.',
    ],
  },
  {
    slug: 'the-weavers',
    kind: 'people',
    eyebrow: 'THE WEAVERS',
    title: 'Hands that keep Banaras alive',
    desc: 'Meet master weavers in their family workshops in the old city.',
    image: '/images/about-weavers.jpg',
    story: [
      'Banaras has been famous for silk for centuries — the Banarasi saree, woven with gold and silver thread, is worn at weddings across India and treasured as an heirloom. But behind every saree is a family. In the old city\'s weaving neighbourhoods, looms still clatter inside homes, where skills pass from grandfather to father to son, and a single elaborate saree can take weeks of patient, precise work.',
      'When you visit with us, you step into that world as a guest. You will sit beside a master weaver, watch the shuttle fly and the pattern grow thread by thread, and hear how designs that look like pure decoration carry centuries of meaning — paisleys, flowers and temple motifs woven for brides the weaver will never meet. It is slow, skilled, beautiful work, and seeing it changes how you look at every textile afterwards.',
      'It also matters that you come. Handloom weaving faces hard competition from power looms and cheap imitations, and many weaving families struggle to keep the craft alive. Visitors who take the time to watch, learn and buy fairly — only if they wish — help show the next generation that their heritage has value in the modern world.',
    ],
    expect: [
      'A visit to a family workshop in the old city, not a showroom.',
      'A master weaver demonstrating the loom and explaining the patterns.',
      'The chance to see and touch real Banarasi silk, and learn how to recognise handloom work.',
      'Stories of the craft, the neighbourhood and the families who keep it alive.',
      'No pressure to buy — learning and watching come first.',
    ],
    tips: [
      'Ask before photographing the weavers or their work; most are happy, but it is polite to check.',
      'Remove your shoes if asked when entering a home workshop.',
      'If you buy, choose slowly and ask about the silk, the zari thread and how to care for it at home.',
      'Carry cash for small pieces like scarves or stoles; larger purchases can usually be shipped.',
    ],
  },
  {
    slug: 'priests-and-rituals',
    kind: 'people',
    eyebrow: 'THE PRIESTS & RITUALS',
    title: 'Witness, don’t just watch',
    desc: 'Sit with the priests and understand the meaning behind every prayer.',
    image: '/images/about-priests.jpg',
    story: [
      'From before dawn, Varanasi\'s ghats belong to prayer. Priests perform rituals for families who have come from across India — for ancestors, for newborns, for marriages, for the dead. To a first-time visitor from abroad, it can look like a beautiful blur of flowers, fire, water and Sanskrit chanting. We believe you deserve to understand what you are seeing, and to witness it with respect rather than as a spectacle.',
      'With Ganga Soul, you sit with priests who are willing to explain their work: why water is offered to the sun, what the aarti lamps signify, how a ritual for one\'s ancestors connects a family across generations. You will learn where to stand, when to remove your shoes, how to receive a blessing or a tilak on your forehead if you wish, and how to decline gracefully if you prefer only to observe.',
      'Many of our guests tell us this is the moment Varanasi stops being \'exotic\' and becomes human. Behind the ritual is something universal — love for family, gratitude for life, grief for those lost, hope for what comes next. The priests of Varanasi have held that space for people for thousands of years, and meeting them properly is a privilege we are proud to share.',
    ],
    expect: [
      'Time seated with a priest who explains the meaning behind the rituals.',
      'Clear guidance on etiquette — shoes, dress, photography and where to sit.',
      'The option to take part respectfully, such as offering a lamp, or simply to observe.',
      'Honest answers about Hindu practice, belief and daily religious life in Varanasi.',
      'A calm, unhurried experience, away from the push of the crowds where possible.',
    ],
    tips: [
      'Dress modestly — shoulders and knees covered — and wear shoes that slip off easily.',
      'Never photograph a ritual or a priest without asking first; some moments are private.',
      'Carry small notes if you wish to make a donation or buy flowers for an offering.',
      'If you are offered prasad (blessed food) or a tilak, accept with your right hand — or smile and decline politely.',
    ],
  },
]

export const aboutCards: AboutCard[] = [...aboutValues, ...aboutPeople]
