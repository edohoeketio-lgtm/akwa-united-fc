export const CURRENCIES = {
  NGN: { symbol: '₦', rate: 1550, label: 'NIGERIA (NGN ₦)' },
  USD: { symbol: '$', rate: 1, label: 'UNITED STATES (USD $)' },
  GBP: { symbol: '£', rate: 0.79, label: 'UNITED KINGDOM (GBP £)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUROPE (EUR €)' },
};

export function formatPrice(usdPrice, currencyCode = 'NGN') {
  const c = CURRENCIES[currencyCode] || CURRENCIES.NGN;
  const val = usdPrice * c.rate;
  if (currencyCode === 'NGN') {
    return `${c.symbol}${Math.round(val / 500) * 500 ? (Math.round(val / 500) * 500).toLocaleString() : val.toLocaleString()}`;
  }
  return `${c.symbol}${val.toFixed(2)}`;
}

export const HERO_SLIDES = [
  {
    id: 1,
    category: 'FIRST TEAM',
    date: '08 DEC 2026',
    title: 'THE PROMISE, REBUILT: UNDER THE FLOODLIGHTS AT THE NEST OF CHAMPIONS',
    image: '/images/nest-1.jpg',
    link: '/teams/men/squad',
  },
  {
    id: 2,
    category: '26/27 COLLECTION',
    date: '06 DEC 2026',
    title: 'THE 26/27 PROMISE ORANGE MATCH JERSEY IS HERE',
    image: '/images/akwa-home-hero.jpg',
    link: '/shop/products/home-jersey-26-27',
  },
  {
    id: 3,
    category: 'MATCHDAY',
    date: '04 DEC 2026',
    title: 'AKWA UNITED 3-0 CALABAR ROVERS: UNBEATEN RUN CONTINUES IN UYO',
    image: '/images/akwa-squad-huddle.jpg',
    link: '/teams/men/squad',
  },
];

export const FEATURED_SHOP_PRODUCTS = [
  {
    id: 'home-jersey-26-27',
    slug: 'home-jersey-26-27',
    title: '26/27 Match Home Jersey',
    shortLabel: 'HOME',
    priceUsd: 45,
    badge: 'FREE CUSTOMIZATION',
    badgeType: 'red',
    customizable: true,
    colorName: 'Promise Orange',
    colorHex: '#FF6900',
    image: '/images/akwa-home-lookbook.jpg',
    gallery: [
      '/images/akwa-home-lookbook.jpg',
      '/images/akwa-home-hero.jpg',
      '/images/nest-1.jpg',
      '/images/nest-3.jpg',
    ],
    description:
      'Engineered for the Nest of Champions. The 26/27 Akwa United Match Home Jersey blends our iconic Promise Orange with subtle architectural rib textures inspired by the Godswill Akpabio International Stadium in Uyo. Lightweight breathable jacquard mesh with heat-applied crest.',
  },
  {
    id: 'away-jersey-26-27',
    slug: 'away-jersey-26-27',
    title: '26/27 Match Away Jersey',
    shortLabel: 'AWAY',
    priceUsd: 45,
    badge: 'CUSTOMIZABLE',
    badgeType: 'black',
    customizable: true,
    colorName: 'Stark White',
    colorHex: '#FFFFFF',
    image: '/images/akwa-away-lookbook.jpg',
    gallery: [
      '/images/akwa-away-lookbook.jpg',
      '/images/akwa-home-hero.jpg',
      '/images/nest-1.jpg',
    ],
    description:
      'Crisp Stark White away strip trimmed with Promise Orange cuffs and collar detailing. Built for away days across Nigeria and streetwear styling worldwide.',
  },
  {
    id: 'third-jersey-26-27',
    slug: 'third-jersey-26-27',
    title: '26/27 Third Heritage Jersey',
    shortLabel: 'THIRD',
    priceUsd: 48,
    badge: 'FREE CUSTOMIZATION',
    badgeType: 'red',
    customizable: true,
    colorName: 'Pitch Black',
    colorHex: '#111111',
    image: '/images/akwa-home-hero.jpg',
    gallery: [
      '/images/akwa-home-hero.jpg',
      '/images/akwa-home-lookbook.jpg',
    ],
    description:
      'All-black floodlight edition celebrating the 2020-21 NPFL Champions with metallic Promise Orange crest detailing.',
  },
  {
    id: 'fourth-jersey-26-27',
    slug: 'fourth-jersey-26-27',
    title: '26/27 Fourth Uyo Edition',
    shortLabel: 'FOURTH',
    priceUsd: 52,
    badge: 'PROMISE CAPSULE',
    badgeType: 'orange',
    customizable: true,
    colorName: 'Ibeno Sand / Orange',
    colorHex: '#D97706',
    image: '/images/akwa-squad-huddle.jpg',
    gallery: [
      '/images/akwa-squad-huddle.jpg',
      '/images/akwa-away-lookbook.jpg',
    ],
    description:
      'Limited lifestyle fourth jersey shot on location at Ibeno Beach and Ibom Plaza. Designed to live beyond the 90 minutes.',
  },
  {
    id: 'gk-home-26-27',
    slug: 'gk-home-26-27',
    title: '26/27 GK Home Jersey',
    shortLabel: 'GK HOME',
    priceUsd: 45,
    badge: 'CUSTOMIZABLE',
    badgeType: 'black',
    customizable: true,
    colorName: 'Deep Slate',
    colorHex: '#1E293B',
    image: '/images/akwa-home-lookbook.jpg',
    gallery: [
      '/images/akwa-home-lookbook.jpg',
    ],
    description: 'Official 26/27 Goalkeeper Home Jersey worn by Jean Efala and Robert Cole.',
  },
  {
    id: 'promise-orange-tumbler',
    slug: 'promise-orange-tumbler',
    title: 'Promise Orange Insulated Tumbler',
    shortLabel: 'TUMBLER',
    priceUsd: 24,
    badge: 'PROMISE CAPSULE',
    badgeType: 'orange',
    customizable: false,
    colorName: 'Promise Orange',
    colorHex: '#FF6900',
    image: '/images/akwa-orange-tumbler.jpg',
    gallery: [
      '/images/akwa-orange-tumbler.jpg',
      '/images/akwa-lifestyle-lookbook.jpg',
    ],
    description:
      '40oz matte Promise Orange double-wall insulated stainless-steel quencher tumbler with matte black lid, handle, and reusable straw. Keeps drinks ice-cold in Uyo heat.',
  },
  {
    id: 'uyo-lifestyle-tee',
    slug: 'uyo-lifestyle-tee',
    title: 'Uyo Heavyweight Tee & Canvas Tote',
    shortLabel: 'LIFESTYLE',
    priceUsd: 28,
    badge: 'PROMISE CAPSULE',
    badgeType: 'orange',
    customizable: false,
    colorName: 'Matte Black / Orange',
    colorHex: '#000000',
    image: '/images/akwa-lifestyle-lookbook.jpg',
    gallery: [
      '/images/akwa-lifestyle-lookbook.jpg',
      '/images/akwa-orange-tumbler.jpg',
    ],
    description:
      'Boxy heavyweight cotton tee with minimalist Promise Orange crest, paired with our heavy canvas "AKWA UNITED · UYO" everyday tote.',
  },
  {
    id: 'uyo-bandana-cap',
    slug: 'uyo-bandana-cap',
    title: 'Promise Cap & Cotton Bandana',
    shortLabel: 'BANDANA',
    priceUsd: 18,
    badge: 'PROMISE CAPSULE',
    badgeType: 'orange',
    customizable: false,
    colorName: 'Orange / Black / White',
    colorHex: '#FF6900',
    image: '/images/akwa-headwear-bandana.jpg',
    gallery: [
      '/images/akwa-headwear-bandana.jpg',
      '/images/akwa-lifestyle-lookbook.jpg',
    ],
    description:
      'Built for Nigerian matchday heat: structured matte-black cotton dad cap with embroidered orange crest + lightweight geometric Promise Orange cotton bandana.',
  },
];

export const LATEST_NEWS = [
  {
    id: 1,
    category: 'FIRST TEAM',
    date: '07 DEC 2026',
    title: 'COACH PAUL OFFOR: "THE ENERGY AT THE NEST OF CHAMPIONS IS BACK"',
    image: '/images/akwa-home-hero.jpg',
  },
  {
    id: 2,
    category: 'CLUB',
    date: '05 DEC 2026',
    title: 'AKWA UNITED LAUNCHES GLOBAL DIASPORA JERSEY SHIPPING TO UK, US & EUROPE',
    image: '/images/akwa-home-lookbook.jpg',
  },
  {
    id: 3,
    category: 'SQUAD',
    date: '02 DEC 2026',
    title: 'KUFRE EBONG NAMED NOVEMBER PLAYER OF THE MONTH AFTER 4-GOAL RUN',
    image: '/images/nest-1.jpg',
  },
  {
    id: 4,
    category: 'COMMUNITY',
    date: '29 NOV 2026',
    title: 'PROMISE KEEPERS VISIT IBOM PLAZA FOR CHRISTMAS FAN MEET & KIT DROP',
    image: '/images/nest-3.jpg',
  },
];

export const LATEST_VIDEOS = [
  {
    id: 1,
    duration: '06:42',
    date: '07 DEC 2026',
    title: 'INSIDE THE NEST EP. 01: THE ROAD BACK TO THE NPFL',
    image: '/images/nest-2.jpg',
  },
  {
    id: 2,
    duration: '02:18',
    date: '05 DEC 2026',
    title: 'TUNNEL CAM: AKWA UNITED 3-0 CALABAR ROVERS AT FLOODLIT UYO',
    image: '/images/akwa-home-hero.jpg',
  },
  {
    id: 3,
    duration: '03:55',
    date: '01 DEC 2026',
    title: 'UYO CULTURE: PLAYERS RATE THE BEST AFANG SPOT IN AKWA IBOM',
    image: '/images/nest-1.jpg',
  },
  {
    id: 4,
    duration: '01:45',
    date: '27 NOV 2026',
    title: '26/27 KIT LOOKBOOK BEHIND THE SCENES AT IBENO BEACH',
    image: '/images/akwa-home-lookbook.jpg',
  },
];

export const SQUAD_GROUPS = [
  {
    role: 'Goalkeepers',
    players: [
      { number: '1', firstName: 'Jean', lastName: 'Efala', country: 'CMR', flag: '🇨🇲', image: 'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=700&q=80' },
      { number: '16', firstName: 'Robert', lastName: 'Cole', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
      { number: '22', firstName: 'Daniel', lastName: 'Japhet', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=80' },
      { number: '30', firstName: 'Azumi', lastName: 'Mustapha', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80' },
    ],
  },
  {
    role: 'Defenders',
    players: [
      { number: '2', firstName: 'Matthew', lastName: 'Etim', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80' },
      { number: '4', firstName: 'Godpower', lastName: 'Igudia', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
      { number: '3', firstName: 'Ali', lastName: 'Chiwendu', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=80' },
      { number: '5', firstName: 'Wisdom', lastName: 'Ndon', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80' },
      { number: '12', firstName: 'Elu', lastName: 'Wilson', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=700&q=80' },
      { number: '15', firstName: 'Keme', lastName: 'Okoriye', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80' },
      { number: '24', firstName: 'Famoyegun', lastName: 'Michael', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
      { number: '27', firstName: 'Kammonke', lastName: 'Willie', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=80' },
    ],
  },
  {
    role: 'Midfielders',
    players: [
      { number: '6', firstName: 'Solomon', lastName: 'Okpako', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80' },
      { number: '8', firstName: 'Essien', lastName: 'Ubong', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80' },
      { number: '10', firstName: 'Ezekiel', lastName: 'Bassey', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
      { number: '14', firstName: 'Seth', lastName: 'Mayi', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=80' },
      { number: '18', firstName: 'Dare', lastName: 'Ojo', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=700&q=80' },
      { number: '20', firstName: 'Uko', lastName: 'Anietie', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80' },
      { number: '21', firstName: 'Paschal', lastName: 'Uba', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80' },
      { number: '26', firstName: 'Asiriuwa', lastName: 'Godwin', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
    ],
  },
  {
    role: 'Forwards',
    players: [
      { number: '7', firstName: 'Friday', lastName: 'Ubong', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=80' },
      { number: '9', firstName: 'Kufre', lastName: 'Ebong', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80' },
      { number: '11', firstName: 'Saidu', lastName: 'Mubarak', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80' },
      { number: '17', firstName: 'Peter', lastName: 'Asuquo', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
      { number: '19', firstName: 'Saviour', lastName: 'Edet', country: 'NGA', flag: '🇳🇬', image: 'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=700&q=80' },
      { number: '29', firstName: 'Damadou', lastName: 'Franck', country: 'CIV', flag: '🇨🇮', image: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=700&q=80' },
    ],
  },
];

export const OFFICIAL_STORES = [
  {
    name: 'Nest of Champions Megastore',
    copy: 'Our flagship matchday retail experience located directly inside Gate A of the Godswill Akpabio International Stadium.',
    address: 'Goodluck Jonathan Blvd, Uyo',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Ibom Plaza Pop-Up',
    copy: 'City-center jersey customization bar and lifestyle capsule drop point in the heart of Uyo.',
    address: 'Ibom Plaza, Ikot Ekpene Rd, Uyo',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Victor Attah Airport Lounge',
    copy: 'Grab authentic Promise Keepers kits and travel wear before boarding your Ibom Air flight.',
    address: 'Victor Attah Int. Airport, Uyo',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Victoria Island Flagship',
    copy: 'Lagos showroom featuring the 26/27 Match Kits, Promise Capsule streetwear, and same-day dispatch.',
    address: 'Akin Adesola St, Victoria Island, Lagos',
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Wuse II Concept Space',
    copy: 'Official Abuja retail partner carrying full matchday strips and limited-edition scarves.',
    address: 'Adetokunbo Ademola Cres, Abuja',
    image: 'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Global Diaspora Dispatch',
    copy: 'Express 5-day tracked DHL shipping to London, Houston, Atlanta, Toronto, and across Europe.',
    address: 'shop.akwaunitedfc.com.ng',
    image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=800&q=80',
  },
];
