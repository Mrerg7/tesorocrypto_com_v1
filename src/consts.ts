export const SITE = {
  name: 'tesorocrypto.com',
  title: 'Tesorocrypto.com for Sale — Crypto Treasure Domain | $27,500',
  description:
    'Buy tesorocrypto.com — premium .com domain meaning "Crypto Treasure" for crypto, DeFi and digital-asset brands. $27,500 USD, escrow-protected. Inquire now.',
  url: 'https://tesorocrypto.com/',
  locale: 'en_US',
  language: 'en-US',
  acquisitionEmail: 'sales@desertrich.com',
  location: 'Phoenix, Arizona, USA',
  updated: '2026-09-24',
  published: '2026-06-01',
  price: 27500,
  priceCurrency: 'USD',
  priceValidUntil: '2027-12-31',
  sameAs: ['https://github.com/Mrerg7/tesorocrypto_com_v1'],
} as const;

export const PRICE_LABEL = `$${SITE.price.toLocaleString('en-US')}`;

export const OG_IMAGE = `https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/9359f4df-e8a3-4e6a-8505-1ed0fb40f700/public`;

export const FAVICON = `https://imagedelivery.net/-sPAUAWeA405NiWJ0SNIQA/89284080-a6a5-4d38-eb47-da6077cd6300/public`;

export const ACQUISITION_MAILTO = `mailto:${SITE.acquisitionEmail}?subject=${encodeURIComponent(
  `${SITE.name} — Domain Acquisition Inquiry`,
)}&body=${encodeURIComponent(
  'Hello,\n\nI am interested in acquiring tesorocrypto.com. Please share availability, terms, and next steps.\n\n— ',
)}`;
