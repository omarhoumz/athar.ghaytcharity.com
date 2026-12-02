export default {
  meta: {
    title: 'A drop that changes lives | Athar Initiative, Ghayt Association',
    description:
      'Help drill a new well for the village of Toughza, in Zagora, Morocco, before 25 December. A campaign by the Athar Initiative of the Ghayt Association.',
    descriptionEnded:
      'The Athar Initiative campaign to drill a new well for the village of Toughza, in Zagora, Morocco, ended on 25 December. Thank you to everyone who gave.',
    ogTitle: 'A drop that changes lives | Athar Initiative',
    siteName: 'Ghayt Charity Association',
    aboutTitle: 'About us | Ghayt Charity Association',
    aboutDescription:
      'Meet the Ghayt Association for Social Work: legal status, team and past projects.',
  },
  skip: 'Skip to content',
  logo: 'Athar Initiative, home',
  languages: 'Language',
  nav: {
    home: 'Home',
    campaign: 'The campaign',
    project: 'The project',
    about: 'About us',
    contact: 'Contact',
  },
  menu: { open: 'Open menu', close: 'Close menu' },
  cta: 'Donate now',
  currency: 'MAD',

  hero: {
    title: 'A drop that changes lives',
    text: 'In the village of Toughza, in the province of Zagora, families can wait up to two or three days to fill their jerrycans from a well that isn’t enough. Help us drill a new well that gives them a lasting source of water.',
    cta: 'Donate now',
  },

  progress: {
    aria: 'Campaign progress',
    raised: 'Raised',
    of: 'of',
    goal: 'Goal:',
    remaining: 'Still needed:',
    updated: (date) => `Last updated ${date}`,
    until: (date) => `The campaign runs until ${date}`,
    ended: (date) =>
      `The campaign ended on ${date}. Thank you to everyone who gave`,
    reached: 'Goal reached, thank you!',
    daysLeft: (n) =>
      n === 0 ? 'Last day today' : n === 1 ? '1 day left' : `${n} days left`,
    donors: 'Many gifts, small and large, from people like you got us this far',
  },

  status: {
    title: 'What’s happening today?',
    text: 'In Toughza, a village in the commune of Tamezmoute (Zagora province) visited by Athar Initiative volunteers, 120 families depend on a single well with a weak flow, and the water point is far from it. In autumn and winter its pump runs only 45 minutes a day; in summer it runs 45 minutes, then stops for up to two or three days. Each family can fill only 10 five-litre jerrycans a day (50 litres), and may wait up to two or three days for its turn.',
    quote:
      '“There are dozens of jerrycans for every family, every home… they wait from one day up to two days.”',
    cite: '— An Athar Initiative volunteer during the visit (translated from Darija)',
    conclusion:
      'The answer is clear: a new well. And the chance is in our hands today.',
    imgAlt: 'Villagers filling water containers at the water point',
  },

  project: {
    title: 'What we want to achieve',
    text: 'With this campaign we want to drill a new deep well in Toughza, to take the pressure off the existing one and give the village a lasting, sufficient source of water.',
    whyTitle: 'Why now?',
    why: [
      'Because the existing well isn’t enough, and families can wait up to two or three days for their turn',
      'Because the villagers are ready to help make the project work',
      'Because every delay means the hardship goes on',
    ],
    goalTitle: 'Our goal',
    goalText:
      'To give the affected villages a lasting, safe source of drinking water that changes their lives at the root and gives them dignity.',
    imgAlt: 'Solar-powered water pumping station near the project site',
  },

  costs: {
    badge: 'Where your money goes',
    title: 'What the new well needs',
    text: 'The solar panels and the water tank are already in the village. Your donations pay for what’s missing: the drilling, the pump and the pipes. The rest goes to food baskets.',
    diagramLabel:
      'Diagram of the well: a borehole 260 metres deep down to the groundwater, a pump at the bottom, and pipes carrying water to the existing tank and on to the village sqayas, powered by the existing solar panels.',
    siting:
      'The drilling spot was chosen by a technician using modern instruments and hydrogeological data, then confirmed with the traditional method.',
    depth: '260 m',
    items: {
      drilling: 'Drilling the well',
      drillingDetail: (m, p) => `${m} m × ${p} MAD per metre`,
      pump: 'Pump',
      pipes: 'Pipes and other equipment',
      solar: 'Solar panels',
      tank: 'Water tank',
      sqayas: 'Sqayas (public water fountains)',
      qofaf: 'Food baskets (qoffa)',
      qofafDetail: 'The rest of the goal',
    },
    total: 'Total',
    existing: 'Already there',
    perMeter: (p) => `${p} MAD = one metre of drilling`,
    perMeterText:
      'Every gift, whatever its size, brings the water closer to the surface.',
    cta: 'Fund a metre of the well',
  },

  video: {
    badge: 'Campaign video',
    title: 'See the journey, feel the need',
    text: 'In this video, an Athar Initiative volunteer takes us to the village: one water point, a well that isn’t enough, and families waiting their turn to fill their jerrycans. From the voice of reality, the will to change is born.',
    cta: 'Watch, share and donate',
    play: 'Play the campaign video',
  },

  donate: {
    badge: 'Donate now',
    title: 'It’s time to make a difference',
    text: 'Every dirham you give brings us closer to the first drop of water. Help fund a new well that will end the hardship of 120 families in Toughza. We don’t need miracles, just will… and your support.',
    bankTitle: 'Bank transfer details',
    fields: {
      name: 'Account holder:',
      account: 'Account number:',
      bank: 'Bank:',
      code: 'Bank code:',
      iban: 'IBAN:',
      swift: 'SWIFT / BIC:',
      reference: 'Transfer reference:',
    },
    abroad: 'Giving from outside Morocco? Use the IBAN and SWIFT code.',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: (label) => `Copy ${label}`,
    receipt: 'Send your transfer receipt on WhatsApp',
    receiptMessage:
      'Hello, I made a transfer for the well drilling. Here is my receipt:',
    media: 'I want to support the campaign in the media',
    other: 'I want to contribute another way',
    share: 'Share the campaign with friends',
    linkCopied: 'Link copied',
  },

  impact: {
    badge: 'Our impact',
    title: 'How can one well change everything?',
    text: 'A lasting source of water changes people’s lives completely, from health to education to a dignified life.',
    cards: [
      {
        title: 'Better health',
        text: 'Clean water reduces waterborne disease and protects children and women from the effects of drought and poor hygiene, improving the health of the whole community.',
      },
      {
        title: 'Education',
        text: 'When children don’t spend long hours fetching water, they can focus on school and learning, and build a better future for themselves and their families.',
      },
      {
        title: 'A stronger community',
        text: 'Water doesn’t just quench thirst, it brings life. It lets communities grow crops and raise livestock, building self-reliance and the local economy.',
      },
    ],
  },

  partners: {
    badge: 'Partners',
    title: 'Our friends and partners',
    text: 'They trust us',
  },

  aboutSection: {
    badge: 'About us',
    title: 'About the Ghayt Charity Association',
    p1: 'The Ghayt Association for Social Work is a Moroccan humanitarian initiative working to improve living conditions in rural areas through lasting projects in water, health and education.',
    p2: 'Our current campaign to drill a well in Toughza comes from our commitment to everyone’s right to clean water.',
    quote: 'Because water is life… and we believe everyone has a right to it.',
    follow: 'Follow our work:',
    more: 'Learn more about the association',
  },

  aboutPage: {
    badge: 'About us',
    title: 'Ghayt Association for Social Work',
    intro:
      'A Moroccan humanitarian initiative working to improve living conditions in rural areas through lasting projects in water, health and education.',
    legalTitle: 'Legal status',
    legal: {
      name: 'Legal name',
      status: 'Status',
      registration: 'Registration number',
      founded: 'Founded',
      seat: 'Registered office',
    },
    teamTitle: 'Our team',
    projectsTitle: 'Past projects',
    back: 'Back to the campaign',
    website: 'Visit the association’s website',
    imgAlt: 'Association volunteers during one of its initiatives',
    pending: 'Coming soon',
  },

  footer: {
    orgTitle: 'Ghayt Association',
    orgText:
      'A Moroccan humanitarian initiative improving rural living conditions through lasting projects.',
    contactTitle: 'Contact us',
    email: 'Email:',
    phone: 'Phone / WhatsApp:',
    quickTitle: 'Quick links',
    quick: {
      about: 'About us',
      share: 'Share the campaign',
      contact: 'Contact',
    },
    shareTitle: 'Help spread the campaign:',
    rights: (year) =>
      `© ${year} Ghayt Charity Association. All rights reserved.`,
  },

  share: {
    title: 'A drop that changes lives | Athar Initiative',
    text: 'Help drill a new well for the village of Toughza (Zagora, Morocco) before 25 December.',
    textEnded:
      'The campaign to drill a new well for the village of Toughza (Zagora, Morocco) ended on 25 December. Thank you to everyone who gave.',
    via: (name) => `Share on ${name}`,
    copyLink: 'Copy the campaign link',
    linkCopied: 'Link copied',
  },
}
