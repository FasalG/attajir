/* ------------------------------------------------------------------
   At-Tajir Holidays — central content data
   Edit company info, services, destinations and testimonials here.
------------------------------------------------------------------ */

export const COMPANY = {
  name: 'At-Tajir Holidays',
  tagline: 'Your Journey, Our Responsibility',
  website: 'www.attajironline.com',
  websiteUrl: 'https://www.attajironline.com',
  phoneIN: '+91 86067 77369',
  phoneSA: '+966 50570 5647',
  phoneINHref: '+918606777369',
  phoneSAHref: '+966505705647',
  whatsapp: '918606777369',
  email: 'hello@attajironline.com',
  addresses: [
    {
      country: 'India',
      flag: '🇮🇳',
      lines: ['Olavanna', 'Calicut, Kerala', 'India'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Olavanna+Calicut+Kerala',
      mapEmbed: 'https://www.google.com/maps?q=Olavanna,Calicut,Kerala,India&output=embed',
    },
    {
      country: 'Saudi Arabia',
      flag: '🇸🇦',
      lines: ['Hafar Al Batin', 'Eastern Province', 'Saudi Arabia'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hafar+Al+Batin+Eastern+Province+Saudi+Arabia',
      mapEmbed: 'https://www.google.com/maps?q=Hafar+Al+Batin,Eastern+Province,Saudi+Arabia&output=embed',
    },
  ],
};

export interface Service {
  icon: string; // emoji glyph for lightweight, dependency-free icons
  title: string;
  text: string;
}

export const SERVICES: Service[] = [
  {
    icon: '🌍',
    title: 'Holiday Packages',
    text: 'Curated international & domestic holiday packages tailored to your dates, budget and dream destinations.',
  },
  {
    icon: '✈️',
    title: 'Flight Reservations',
    text: 'Best-fare flight ticket bookings on every major airline, for individuals, families and groups.',
  },
  {
    icon: '🏨',
    title: 'Hotel & Resort Bookings',
    text: 'Handpicked hotels and resorts at the right price — from cosy stays to five-star luxury.',
  },
  {
    icon: '📄',
    title: 'Visa Assistance',
    text: 'End-to-end visa guidance and documentation support for a smooth, stress-free approval.',
  },
  {
    icon: '🕋',
    title: 'Umrah & Religious Travel',
    text: 'Complete Umrah and pilgrimage packages handled with care, devotion and attention to detail.',
  },
  {
    icon: '🛡️',
    title: 'Travel Insurance',
    text: 'Reliable travel insurance so you can explore the world with confidence and peace of mind.',
  },
  {
    icon: '🚕',
    title: 'Airport Transfers & Taxi',
    text: 'Comfortable airport transfers and taxi services for a seamless start to every journey.',
  },
  {
    icon: '🚢',
    title: 'Cruise Bookings',
    text: 'Unforgettable cruise holidays across the world’s most beautiful coastlines and islands.',
  },
  {
    icon: '💼',
    title: 'Corporate Travel',
    text: 'Efficient corporate travel management that keeps your business moving on time and on budget.',
  },
  {
    icon: '👥',
    title: 'Customized Group Tours',
    text: 'Personalised group tours designed around your interests, pace and special occasions.',
  },
  {
    icon: '🤝',
    title: 'Meet & Greet Services',
    text: 'Warm meet & greet assistance at the airport for a welcoming, hassle-free arrival.',
  },
  {
    icon: '🧭',
    title: 'Customized Tour Planning',
    text: 'One-on-one trip planning that turns your travel ideas into a perfectly organised itinerary.',
  },
];

export interface Destination {
  name: string;
  region: string;
  image: string;
  badge?: string;
}

/* Aspirational destinations we serve (imagery only — no pricing). */
export const DESTINATIONS: Destination[] = [
  {
    name: 'Makkah & Madinah',
    region: 'Umrah & Ziyarah',
    badge: 'Spiritual',
    image:
      'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Dubai',
    region: 'United Arab Emirates',
    badge: 'Popular',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Maldives',
    region: 'Indian Ocean',
    badge: 'Honeymoon',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Kashmir',
    region: 'India',
    badge: 'Scenic',
    image:
      'https://images.unsplash.com/photo-1566837497312-7be4a47a5c4e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Istanbul',
    region: 'Türkiye',
    image:
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Bali',
    region: 'Indonesia',
    badge: 'Trending',
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: '10+', label: 'Years of expertise' },
  { value: '15K+', label: 'Happy travellers' },
  { value: '50+', label: 'Destinations served' },
  { value: '24/7', label: 'Customer support' },
];

export interface Reason {
  icon: string;
  title: string;
  text: string;
}

export const REASONS: Reason[] = [
  {
    icon: '⭐',
    title: 'Trusted Expertise',
    text: 'Years of professional experience across leisure, corporate and pilgrimage travel.',
  },
  {
    icon: '💎',
    title: 'Personalised Service',
    text: 'Every itinerary is tailored to you — your pace, your budget, your preferences.',
  },
  {
    icon: '🌐',
    title: 'Global Reach',
    text: 'A strong presence in Kerala and Saudi Arabia serving travellers worldwide.',
  },
  {
    icon: '💰',
    title: 'Best Value',
    text: 'Competitive pricing with complete transparency and no hidden surprises.',
  },
];

export interface Testimonial {
  name: string;
  place: string;
  text: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ahmed Rahman',
    place: 'Umrah Pilgrim',
    text: 'Our Umrah was perfectly organised from start to finish. Everything was handled with such care — we could focus completely on our worship.',
    avatar:
      'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Fatima Noushad',
    place: 'Family Holiday, Maldives',
    text: 'The Maldives package exceeded every expectation. Beautiful resort, smooth transfers and a team that was always one message away.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Rajesh Menon',
    place: 'Corporate Traveller',
    text: 'Reliable, professional and fast. At-Tajir handles all our business travel and we have never missed a booking. Highly recommended.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
];
