// Software offers, care plans, how-it-works steps and FAQ.
// Source: the "Great Light Group software offers" doc, with the prices set on 12 December 2026.
// Edit prices, timelines and copy here; the services page, the /software summary
// and the enquiry form all read from this file.

export interface SoftwareOffer {
  id: string;
  name: string;
  /** Short price label shown large on the card */
  price: string;
  /** Extra words after the price, e.g. "starting price" or "one-time" */
  priceNote: string;
  timeline: string;
  bestFor: string;
  /** One-line pitch for the card */
  line: string;
  button: string;
  whoItsFor: string;
  includes: string[];
  needFromYou: string;
  carePlan: string;
  builtBefore?: string;
  featured?: boolean;
}

export interface CarePlan {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  includes: string;
}

export const SOFTWARE_OFFERS: SoftwareOffer[] = [
  {
    id: 'starter-website',
    name: 'Starter Website',
    price: 'GH₵ 500',
    priceNote: 'starting price',
    timeline: 'Live in 10 working days',
    bestFor: 'Any small business that needs to be found',
    line: 'A clean website that puts your phone number, WhatsApp and location in front of customers, live in 10 days.',
    button: 'Start my website',
    whoItsFor:
      'A shop, church, consultant or small business that has no website or only a Facebook page.',
    includes: [
      'Up to 5 pages (for example Home, About, Services, Gallery, Contact)',
      'WhatsApp chat button and tap-to-call on every page',
      'Google Map with directions to your place',
      'Works fast on phones and on slow data',
      'Listed with Google Search, so people can find your name',
      'Link preview with your logo when the site is shared on WhatsApp',
    ],
    needFromYou:
      'Your logo, 5 to 10 photos, a short write-up of what you do, your phone and WhatsApp numbers, and the website name you want.',
    carePlan: 'Basic Care recommended.',
  },
  {
    id: 'booking-website',
    name: 'Booking Website',
    price: 'GH₵ 700',
    priceNote: 'starting price',
    timeline: 'Live in 3 weeks',
    bestFor: 'Lodges, guesthouses, clinics, labs, salons',
    line: 'Guests and patients book on WhatsApp straight from your website, with your rooms or services, prices and directions in one place.',
    button: 'Get a booking website',
    whoItsFor:
      'Lodges, guesthouses, hotels, clinics, labs and salons that take bookings by phone or WhatsApp.',
    includes: [
      'Up to 10 pages, including one page per room type or service, with photos and prices',
      "A booking form that sends the guest's dates, number of people and choice to your WhatsApp as one ready message",
      'For lodges: room gallery, check-in and check-out times, house rules, and answers on power, water and parking',
      'For clinics and labs: list of tests or services with preparation notes, opening hours and NHIS details',
      'For salons: service menu with prices and a style gallery',
      'Google Map, tap-to-call and WhatsApp on every page',
      'An easy editor so you can change prices, photos and news yourself',
      'Google Search setup and your Google Business Profile linked to the site',
      'A short video showing you how to make changes',
    ],
    needFromYou:
      'Logo, photos of rooms or services (or a photo day with our Media team), your price list, policies, WhatsApp number and access to your Google Business Profile if you have one.',
    carePlan: 'Care Plus recommended, so prices and photos stay current.',
    builtBefore:
      'Country Lodge Nsawam, Royal Solwezi Lodge, Emma-Ike Guesthouse and Alba Medical Diagnostic.',
    featured: true,
  },
  {
    id: 'bookings-and-deposits',
    name: 'Bookings and Deposits',
    price: 'GH₵ 1,500',
    priceNote: 'starting price',
    timeline: 'Live in 4 to 6 weeks',
    bestFor: 'Salons, bridal studios, event venues, lodges',
    line: 'Clients pick a date and pay a deposit by Mobile Money or card, so no-shows stop costing you money.',
    button: 'Take deposits online',
    whoItsFor:
      'Salons, bridal and makeup studios, photographers, event venues and lodges that lose money to no-shows.',
    includes: [
      'Everything in the Booking Website',
      'A booking calendar that shows only the dates and times you are free',
      'Deposit payment by Mobile Money or card through Paystack, paid straight into your account',
      'SMS reminder to the client before the appointment',
      'A private admin page where you see every booking and payment, and can move or cancel them',
      'Optional small online shop for products',
    ],
    needFromYou:
      'Everything for the Booking Website, plus your own Paystack business account (we help you set it up), your deposit rules and your working hours.',
    carePlan:
      'Care Plus is required, because payments and SMS need watching. SMS credit is paid separately.',
    builtBefore: 'Lovely Fobie Glam.',
  },
  {
    id: 'custom-app',
    name: 'Custom App or System',
    price: 'From GH₵ 2,000',
    priceNote: 'final price in your written plan',
    timeline: 'Usually 6 to 12 weeks',
    bestFor: 'Businesses with an idea no package fits',
    line: 'Have an idea for an app or system? We plan it with you, build it, and keep it running.',
    button: 'Talk about my idea',
    whoItsFor:
      'Businesses that need something no package covers: a phone app, a staff dashboard, a payment system or an AI tool that reads documents.',
    includes: [
      'A free call, then a written plan with screens, features, price and dates',
      'Building in stages, with something to try every two weeks',
      'Android and iPhone apps from one build, when you need an app',
      'Launch, staff training and 30 days of free fixes',
    ],
    needFromYou:
      'A description of the problem, who will use it, and a person who can answer questions each week.',
    carePlan: 'Growth Care, or a support plan priced in the written plan.',
    builtBefore: 'LightEx (money exchange system) and LearnMate AI (study assistant).',
  },
];

export const CARE_PLANS: CarePlan[] = [
  {
    id: 'basic-care',
    name: 'Basic Care',
    price: 'GH₵ 200',
    priceNote: 'a month',
    includes:
      'Hosting, security updates, weekly backups, the site checked daily, 1 small change a month.',
  },
  {
    id: 'care-plus',
    name: 'Care Plus',
    price: 'Agreed with you',
    priceNote: 'monthly',
    includes:
      'Everything in Basic Care, up to 3 hours of changes (prices, photos, new pages), a monthly report on visits and WhatsApp clicks, Google Business Profile kept up to date.',
  },
  {
    id: 'growth-care',
    name: 'Growth Care',
    price: 'Agreed with you',
    priceNote: 'monthly',
    includes:
      'Everything in Care Plus, up to 8 hours of work, 2 blog posts a month written for Google search, first reply within 4 working hours.',
  },
];

export const CARE_PLANS_LINE =
  'Your site stays online, safe and up to date while you run your business.';

export const HOW_IT_WORKS: { title: string; text: string }[] = [
  {
    title: 'Tell us about your business.',
    text: 'Send a WhatsApp message or fill the form; we call you back for a free 20-minute chat.',
  },
  {
    title: 'Get a written quote.',
    text: "Within 24 hours you receive the offer, the price in cedis, what's included and the launch date.",
  },
  {
    title: 'Pay the deposit and send your content.',
    text: '60% by Mobile Money or bank transfer starts the work; you send photos, prices and text.',
  },
  {
    title: 'See your first version.',
    text: 'We share a private link to try on your phone; you get two rounds of changes.',
  },
  {
    title: 'Go live.',
    text: 'You pay the balance, the site goes live on your web address, and we set up Google and send a short how-to video.',
  },
  {
    title: 'We stay with you.',
    text: '30 days of free fixes, then your care plan keeps the site running.',
  },
];

export const OFFERS_FAQ: { q: string; a: string }[] = [
  {
    q: 'How do I pay?',
    a: '60% to start and 40% before the site goes live, by Mobile Money or bank transfer. Custom apps are paid in three parts: 40% to start, 30% when you approve the designs and 30% at launch. Care plans are paid monthly in advance.',
  },
  {
    q: 'Do I need to buy hosting and a domain?',
    a: 'Hosting is included in every care plan. The web address (domain) is registered in your own name, and you pay its yearly renewal, usually about GH₵ 170 to 190 a year for a .com. We handle the setup for you.',
  },
  {
    q: 'Who owns the website?',
    a: 'Once it is fully paid, the website, its content and the web address are yours. If you ever move to another developer, we hand everything over.',
  },
  {
    q: 'Can I make changes after launch?',
    a: 'Yes. You can change prices, photos and news yourself in the editor. Small changes are covered by your care plan, and fixes for anything we got wrong are free for the first 30 days. New features are quoted before we start.',
  },
  {
    q: 'How long does it take?',
    a: 'A Starter Website takes 10 working days and a Booking Website 3 weeks, counted from when we receive your photos and text. Most delays come from waiting on content, so having it ready speeds things up.',
  },
  {
    q: "I don't have good photos. Can you help?",
    a: 'Yes. Our Media team can do a photo or video day at your place, priced separately.',
  },
];

/** Options for the enquiry form's dropdown, in display order. */
export const ENQUIRY_OPTIONS: { id: string; label: string }[] = [
  ...SOFTWARE_OFFERS.map((o) => ({ id: o.id, label: `${o.name} (${o.price})` })),
  ...CARE_PLANS.map((c) => ({
    id: c.id,
    label: `${c.name} care plan (${c.price === 'Agreed with you' ? 'price agreed with you' : `${c.price} ${c.priceNote}`})`,
  })),
  { id: 'not-sure', label: "I'm not sure yet, help me choose" },
];

export const DEFAULT_ENQUIRY_OPTION = 'booking-website';

/** Event the offer buttons fire so the enquiry form can preselect that offer. */
export const SELECT_OFFER_EVENT = 'glg:select-offer';

export function selectOffer(id: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<string>(SELECT_OFFER_EVENT, { detail: id }));
}
