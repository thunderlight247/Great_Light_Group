/**
 * Client websites that are live right now, shown in the "Sites we've built" gallery.
 *
 * Every site here was opened at its live address on 12 Dec 2026, and the screenshot
 * in /public/gallery was taken from it that day. Each line only describes what the
 * live site shows. To remove a client, delete their entry and their screenshot.
 */

export interface ClientSite {
  id: string;
  name: string;
  kind: string;
  location: string;
  /** One plain line on what the owner got, taken from what the live site shows. */
  line: string;
  url: string;
  /** Address shown on the card, without https:// */
  displayUrl: string;
  image: string;
  imageAlt: string;
}

export const CLIENT_SITES: ClientSite[] = [
  {
    id: 'royal-solwezi',
    name: 'Royal Solwezi Lodge',
    kind: 'Lodge',
    location: 'Agona Swedru, Central Region',
    line: 'Rooms, conference room and event centre on one site, with a booking page and WhatsApp for enquiries.',
    url: 'https://www.royalsolwezilodge.com',
    displayUrl: 'royalsolwezilodge.com',
    image: '/gallery/royal-solwezi.webp',
    imageAlt: 'Home page of the Royal Solwezi Lodge website',
  },
  {
    id: 'country-lodge',
    name: 'Country Lodge',
    kind: 'Hotel',
    location: 'Nsawam, Eastern Region',
    line: 'Rooms, pool and bar shown with photos, and guests can send an enquiry or book on WhatsApp.',
    url: 'https://country-lodge-psi.vercel.app',
    displayUrl: 'country-lodge-psi.vercel.app',
    image: '/gallery/country-lodge.webp',
    imageAlt: 'Home page of the Country Lodge website',
  },
  {
    id: 'alba-medical',
    name: 'Alba Medical Diagnostic Centre',
    kind: 'Clinic and lab',
    location: 'Bolgatanga, Upper East Region',
    line: 'Tests and scans listed clearly, with booking on WhatsApp and NHIS information for patients.',
    url: 'https://www.albamedicaldiagnostics.com',
    displayUrl: 'albamedicaldiagnostics.com',
    image: '/gallery/alba-medical.webp',
    imageAlt: 'Home page of the Alba Medical Diagnostic Centre website',
  },
  {
    id: 'lovely-fobie',
    name: 'Lovely Fobie Glam & Health Consult',
    kind: 'Beauty and skin care',
    location: 'Ho, Volta Region',
    line: 'Clients book online and pay a deposit by MoMo or card, and products can be ordered from the same site.',
    url: 'https://lovelyfobieghc.com',
    displayUrl: 'lovelyfobieghc.com',
    image: '/gallery/lovely-fobie.webp',
    imageAlt: 'Home page of the Lovely Fobie Glam and Health Consult website',
  },
  {
    id: 'moredays-hairthentic',
    name: 'Moredays Hairthentic',
    kind: 'Hair studio',
    location: 'Teshie, Accra',
    line: 'Braids, wigs and hair care shown in one place, with appointments booked on WhatsApp.',
    url: 'https://moredays-hairthentic.vercel.app',
    displayUrl: 'moredays-hairthentic.vercel.app',
    image: '/gallery/moredays-hairthentic.webp',
    imageAlt: 'Home page of the Moredays Hairthentic website',
  },
  {
    id: 'nobyst',
    name: 'NOBYST Global Ltd',
    kind: 'Phone shop and mobile money',
    location: 'Techiman, Bono East Region',
    line: 'An online shop with a cart and customer accounts for phones and accessories.',
    url: 'https://nobyst.com',
    displayUrl: 'nobyst.com',
    image: '/gallery/nobyst.webp',
    imageAlt: 'Home page of the NOBYST Global website',
  },
  {
    id: 'nutrition-guide',
    name: 'Nutrition Guide by Small Madam',
    kind: 'Nutrition coaching',
    location: 'Kumasi, Ashanti Region',
    line: 'Products and coaching explained simply, with orders on WhatsApp and doorstep delivery.',
    url: 'https://www.nutritionguide.xyz',
    displayUrl: 'nutritionguide.xyz',
    image: '/gallery/nutrition-guide.webp',
    imageAlt: 'Home page of the Nutrition Guide website',
  },
  {
    id: 'redeem-legal',
    name: 'Redeem Publication and Legal Consult',
    kind: 'Documents and publishing',
    location: 'Ashaiman, Greater Accra',
    line: 'Each documentation and publishing service has its own page, with enquiries on WhatsApp.',
    url: 'https://redeemlegal.vercel.app',
    displayUrl: 'redeemlegal.vercel.app',
    image: '/gallery/redeem-legal.webp',
    imageAlt: 'Home page of the Redeem Publication and Legal Consult website',
  },
];
