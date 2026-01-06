// Portfolio images - using placeholder URLs (replace with actual images)
export const portfolioImages = {
  portraits: [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
      alt: 'Individual portrait with character',
      category: 'portraits',
      title: 'Personal Portrait',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
      alt: 'Beauty portrait',
      category: 'portraits',
      title: 'Beauty Portrait',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
      alt: 'Environmental portrait',
      category: 'portraits',
      title: 'Environmental Portrait',
    },
  ],
  family: [
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80',
      alt: 'Family session with genuine interactions',
      category: 'family',
      title: 'Family Portrait',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=800&q=80',
      alt: 'Maternity shoot',
      category: 'family',
      title: 'Maternity',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
      alt: 'Kids portrait',
      category: 'family',
      title: 'Kids Portrait',
    },
  ],
  corporate: [
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80',
      alt: 'Executive headshot',
      category: 'corporate',
      title: 'Executive Headshot',
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
      alt: 'Team photo',
      category: 'corporate',
      title: 'Team Photo',
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      alt: 'Company event',
      category: 'corporate',
      title: 'Corporate Event',
    },
  ],
};

export const services = [
  {
    id: 'portrait',
    title: 'Portrait Session',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    description: 'Personal portrait session untuk profile, social media, atau personal branding. Collaborative session untuk bring out your best self.',
    includes: [
      '1-2 jam session',
      'Wardrobe consultation',
      '20+ edited high-res images',
      'Online gallery',
      'Print rights',
    ],
    price: 'Rp 2.500.000',
    bestFor: 'Professionals, creatives, personal branding',
  },
  {
    id: 'family',
    title: 'Family Session',
    image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&q=80',
    description: 'Genuine moments dengan keluarga Anda. Bukan foto kaku yang dibuat-buat, tapi authentic interactions yang akan Anda treasure.',
    includes: [
      '1.5-2 jam session',
      'In-studio atau outdoor location',
      'Up to 6 family members',
      '30+ edited images',
      'Family album option',
    ],
    price: 'Rp 3.500.000',
    bestFor: 'Families, milestones, annual portraits',
  },
  {
    id: 'corporate-headshots',
    title: 'Corporate Headshots',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
    description: 'Executive portraits dan team photos dengan consistent quality untuk company branding.',
    includes: [
      'In-studio atau on-location',
      'Quick setup untuk efficiency',
      'Retouched images within 3 days',
      'Usage rights untuk corporate needs',
    ],
    price: 'Rp 750.000/person (min 5 pax)',
    bestFor: 'Companies, LinkedIn profiles, websites',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    description: 'Documentation untuk company events - townhalls, award ceremonies, product launches.',
    includes: [
      'Full event coverage',
      'Candid dan formal shots',
      'Same-day preview (select images)',
      'Full delivery within 1 week',
    ],
    price: 'Rp 7.500.000/event',
    bestFor: 'Corporate events, conferences',
  },
  {
    id: 'maternity-newborn',
    title: 'Maternity & Newborn',
    image: 'https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=600&q=80',
    description: 'Celebration of new life. Intimate sessions yang menangkap momen precious ini.',
    includes: [
      'Specialized session',
      'Props dan setup',
      'Artistic editing',
      'Keepsake prints',
    ],
    price: 'Rp 3.000.000',
    bestFor: 'Expecting parents, newborns up to 2 weeks',
  },
];

export const studioFeatures = [
  { icon: '◻', label: '500 sqm shooting space' },
  { icon: '◻', label: '5+ backdrop options' },
  { icon: '◻', label: 'Full lighting equipment' },
  { icon: '◻', label: 'Comfortable client lounge' },
  { icon: '◻', label: 'Private changing room' },
];

export const studioImages = [
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    alt: 'Main studio shooting area',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    alt: 'Natural light corner',
  },
  {
    src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    alt: 'Client lounge area',
  },
];

export const photographer = {
  name: 'Andika Wijaya',
  title: 'Founder & Lead Photographer',
  image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80',
  bio: [
    'Photography journey dimulai 15 tahun lalu dengan kamera film bekas ayah. Sejak itu, obsesi untuk menangkap momen dan menciptakan image yang meaningful tidak pernah padam.',
    'Setelah mendalami fashion photography di Paris dan bekerja dengan berbagai brand international, Lumina Studio didirikan pada 2018 dengan misi sederhana: membuat setiap orang merasa beautiful dan seen di depan kamera.',
    'Approach saya: setiap session adalah collaboration. Saya tidak sekadar memotret, tapi bekerja sama dengan Anda untuk menghasilkan gambar yang truly represent who you are.',
  ],
  credentials: [
    'Featured in Harper\'s Bazaar, Tatler, Prestige',
    'Worked with Fortune 500 companies',
    'Certified by Professional Photographers of Asia',
  ],
  teamNote: 'Didukung oleh tim assistant dan retoucher yang talented',
};

export const testimonials = [
  {
    id: 1,
    quote: 'Kami family yang notoriously tidak photogenic dan camera shy. Andika somehow made us all relaxed dan hasilnya? Foto yang finally kami mau pajang di rumah. Magic!',
    name: 'The Santoso Family',
    role: null,
    session: 'Family Portrait',
    image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=200&q=80',
  },
  {
    id: 2,
    quote: 'LinkedIn profile saya sekarang stand out. Banyak yang bilang foto ini bikin mereka ingat saya. Best investment untuk personal branding.',
    name: 'Rina Wijaya',
    role: 'CMO, Tech Startup',
    session: 'Executive Portrait',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
  },
  {
    id: 3,
    quote: 'Organizing photoshoot untuk 50 executives itu nightmare. Lumina made it seamless dan hasilnya consistent excellent across the board.',
    name: 'HR Director',
    role: 'Multinational Bank',
    session: 'Corporate Headshots',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  },
];

export const stats = [
  { value: '500+', label: 'sessions/year' },
  { value: '50+', label: 'corporate clients' },
  { value: '5.0', label: 'Google rating' },
];

export const experienceSteps = [
  {
    phase: 'Before the Session',
    steps: [
      {
        number: 1,
        title: 'Consultation',
        description: 'Setelah booking, kita akan chat atau call untuk discuss your vision, preferences, dan goals. Apa yang ingin dicapai dari session ini?',
      },
      {
        number: 2,
        title: 'Preparation Guide',
        description: 'Anda akan terima guide untuk prepare - dari wardrobe tips sampai grooming suggestions. Jangan khawatir, kami guide Anda.',
      },
    ],
  },
  {
    phase: 'The Session',
    steps: [
      {
        number: 3,
        title: 'Welcome',
        description: 'Tiba di studio, disambut dengan welcome drink. Relax, get comfortable dengan space.',
      },
      {
        number: 4,
        title: 'Styling Check',
        description: 'Review wardrobe options Anda, finalize looks, touch up if needed.',
      },
      {
        number: 5,
        title: 'The Shoot',
        description: 'Collaborative session dengan direction dan guidance. Music yang sesuai mood, vibe yang relaxed. Bukan military drill.',
      },
    ],
  },
  {
    phase: 'After the Session',
    steps: [
      {
        number: 6,
        title: 'Preview',
        description: 'Dalam 48 jam, Anda terima online gallery untuk select favorites.',
      },
      {
        number: 7,
        title: 'Final Delivery',
        description: 'Images di-retouch professionally dan delivered dalam 1-2 minggu via online gallery. Print-ready files included.',
      },
    ],
  },
];

export const pricingCategories = [
  {
    title: 'Portraits',
    items: [
      {
        name: 'Individual Portrait Session',
        price: 'Rp 2.500.000',
        details: ['1-2 jam session', '20+ edited images', 'Online gallery dengan download'],
      },
      {
        name: 'Executive Portrait',
        price: 'Rp 1.500.000',
        details: ['30-45 menit session', '5 edited images', 'Retouching included'],
      },
    ],
  },
  {
    title: 'Family',
    items: [
      {
        name: 'Family Session',
        price: 'Rp 3.500.000',
        details: ['1.5-2 jam', '30+ edited images', 'Up to 6 people'],
      },
      {
        name: 'Extended Family',
        price: 'Rp 5.000.000',
        details: ['2-3 jam', '50+ images', 'Multi-generation'],
      },
    ],
  },
  {
    title: 'Corporate',
    items: [
      {
        name: 'Team Headshots',
        price: 'Rp 750.000/person',
        details: ['Minimum 5 people'],
      },
      {
        name: 'Event Coverage',
        price: 'From Rp 7.500.000',
        details: ['Full day coverage available'],
      },
    ],
  },
];

export const addOns = [
  { name: 'Additional edited images', price: 'Rp 100.000/image' },
  { name: 'Rush delivery (3 days)', price: '+50%' },
  { name: 'Print products', price: 'Custom quote' },
];

export const faqs = [
  {
    question: 'Bagaimana jika saya tidak photogenic?',
    answer: 'Tidak ada orang yang tidak photogenic - hanya belum menemukan photographer yang tepat. Saya akan guide Anda step by step, dari pose sampai expression. Banyak client yang self-proclaimed "camera shy" akhirnya surprised dengan hasil.',
  },
  {
    question: 'Berapa lama sesi berlangsung?',
    answer: 'Portrait individual sekitar 1-2 jam, family 1.5-2 jam. Tidak di-rush - kita take time untuk get comfortable dan capture variety of looks.',
  },
  {
    question: 'Apakah saya perlu bawa makeup artist?',
    answer: 'Untuk portrait dan family, natural makeup yang Anda biasa pakai cukup - kami punya tips di preparation guide. Untuk corporate atau special occasions, kami bisa rekomendasikan MUA partner dengan harga khusus.',
  },
  {
    question: 'Bisa request specific editing style?',
    answer: 'Tentu! Saat consultation, kita akan discuss editing preference - apakah prefer clean and bright, moody, atau film-like. Share reference images sangat membantu.',
  },
  {
    question: 'Bagaimana dengan photos yang tidak dipilih?',
    answer: 'Anda hanya menerima yang sudah di-select dan di-edit. Outtakes tidak dishare untuk maintain quality control.',
  },
];

export const sessionTypes = [
  'Portrait',
  'Family',
  'Corporate',
  'Maternity',
  'Other',
];

export const locationOptions = [
  'Studio',
  'Outdoor',
  'On-location',
];

export const hearAboutOptions = [
  'Instagram',
  'Google Search',
  'Referral dari teman',
  'Event/Pameran',
  'Lainnya',
];
