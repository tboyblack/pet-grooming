export const siteConfig = {
  name: 'Boca Pet Grooming',
  legalName: 'Boca Pet Grooming LLC',
  url: 'https://www.bocapetgrooming.com',
  description:
    'Cage-free mobile dog grooming in Boca Raton, FL. Boca Pet Grooming brings gentle, one-on-one baths and haircuts right to your driveway.',
  phoneDisplay: '(561) 555-0199',
  phoneSchema: '+1-561-555-0199',
  phoneHref: 'tel:+15615550199',
  smsHref: 'sms:+15615550199',
  email: 'hello@bocapetgrooming.com',
  formEndpoint: 'https://formspree.io/f/YOUR_FORM_ENDPOINT',
  priceRange: '$$',
  hours: {
    schema: ['Mo-Sa 08:00-18:00'],
    displayDays: 'Monday – Saturday',
    displayTime: '8:00 AM – 6:00 PM',
    note: 'By appointment only · Sunday Closed',
  },
  serviceArea: ['East Boca', 'West Boca', 'Mizner Park', 'Boca Del Mar', 'Delray Beach'],
  services: [
    {
      name: 'Full Groom',
      price: 'Starting at $85',
      description: 'Warm bath, blueberry facial, blow-dry, full haircut, nail trim, and ear cleaning.',
    },
    {
      name: 'Bath & Tidy',
      price: 'Starting at $60',
      description: 'Bath, brush-out, sanitary/face/feet trim, nail trim, and ear cleaning.',
    },
    {
      name: 'Puppy’s First Groom',
      price: 'Starting at $50',
      description: 'Gentle introduction to bathing, brushing, and dryer sounds for pups under 6 months.',
    },
    {
      name: 'De-Shedding Add-On',
      price: 'Starting at $25',
      description: 'Specialized shampoo and undercoat removal to keep your home fur-free.',
    },
  ],
  faqs: [
    {
      q: 'Do you need access to my water or electricity?',
      a: 'No! Our grooming setup is self-contained with fresh warm water and onboard power. We just need a safe place to park.',
    },
    {
      q: 'Which areas of Boca Raton do you cover?',
      a: 'We serve East Boca, West Boca, Mizner Park, Boca Del Mar, and surrounding border neighborhoods.',
    },
    {
      q: 'How long does an appointment take?',
      a: 'Most grooms take 60 to 90 minutes depending on breed, size, and coat condition—one-on-one with no waiting in cages.',
    },
  ],
  gallery: [
    {
      src: '/images/goldendoodle-boca.webp',
      alt: 'Freshly groomed Goldendoodle after a mobile groom in East Boca Raton',
      caption: 'Teddy Bear Cut · East Boca',
    },
    {
      src: '/images/yorkie-boca.webp',
      alt: 'Yorkie bath and tidy trim by Boca Pet Grooming',
      caption: 'Bath & Tidy · West Boca',
    },
    {
      src: '/images/frenchie-boca.webp',
      alt: 'Clean and happy French Bulldog after de-shedding treatment',
      caption: 'De-Shedding & Bath · Mizner Park',
    },
    {
      src: '/images/puppy-boca.webp',
      alt: 'Puppy’s first groom inside the mobile grooming van',
      caption: 'Puppy’s First Groom · Boca Del Mar',
    },
  ],
  // Add inside siteConfig in data/site.ts
googleReviewsUrl: 'https://g.page/r/YOUR_GOOGLE_REVIEW_LINK/review',
reviews: [
  {
    name: 'Sarah M.',
    area: 'West Boca',
    pet: 'Goldendoodle',
    rating: 5,
    quote:
      'Best grooming experience we’ve ever had. Our Doodle is normally terrified of car rides, and he walked right back inside happy and spotless.',
  },
  {
    name: 'David R.',
    area: 'East Boca',
    pet: 'French Bulldog',
    rating: 5,
    quote:
      'Super convenient having them pull up right outside our driveway. On time, gentle, and zero mess left behind.',
  },
  {
    name: 'Elena G.',
    area: 'Mizner Park',
    pet: 'Yorkie',
    rating: 5,
    quote:
      'Finally a groomer who doesn’t keep my senior dog in a cage all morning. Worth every penny.',
  },
],
};