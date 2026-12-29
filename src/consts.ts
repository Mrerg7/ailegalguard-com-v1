export const SITE = {
  name: 'ailegalguard.com',
  title: 'ailegalguard.com | Premium Domain for Sale | AI Legal Guard',
  description:
    'ailegalguard.com is for sale (serious offers considered) — a .com domain for AI law, compliance and legal protection. Escrow-protected transfer. Serious offers considered.',
  url: 'https://ailegalguard.com/',
  locale: 'en_US',
  acquisitionEmail: 'sales@desertrich.com',
  updated: '2026-10-09',
  priceDisplay: 'Serious offers considered',
  currency: 'USD',
} as const;

export const ACQUISITION_MAILTO = `mailto:sales@desertrich.com?subject=Offer%3A%20ailegalguard.com`;
export const BUY_MAILTO = ACQUISITION_MAILTO;
export const OFFER_MAILTO = ACQUISITION_MAILTO;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: 'Is ailegalguard.com actually available right now?',
    a: `Yes. ${SITE.name} is a single, one-of-one asset that is registered and available for immediate acquisition. There is no competing listing and no second copy — when it sells, it is gone.`,
  },
  {
    q: `Is ailegalguard.com for sale?`,
    a: `Yes. ${SITE.name} is for sale and serious offers are considered, as a one-time acquisition with no renewal fees owed to us. The sale covers the domain name itself and the transfer of full ownership to you.`,
  },
  {
    q: 'How does the purchase and transfer actually work?',
    a: 'Funds are held by an escrow provider chosen by buyer and seller until the transfer completes. Once payment clears, the domain is unlocked, the auth/EPP code is released, and it is pushed or transferred to the registrar account you nominate. Most closings finish within one to seven days.',
  },
  {
    q: 'Can I make an offer?',
    a: 'Yes. Serious, funded offers are reviewed personally. Email your offer and timeline to sales@desertrich.com — we respond to qualified buyers within 24 hours.',
  },
  {
    q: 'What exactly do I receive when I buy?',
    a: 'You receive full ownership of the domain name ailegalguard.com, transferred to a registrar of your choice with a clean title. No website, content, trademark, social handles, or revenue is included unless separately agreed in writing.',
  },
  {
    q: 'Can terms be discussed?',
    a: 'Terms for qualified offers can be discussed through the escrow provider chosen by buyer and seller. Ask when you inquire.',
  },
];
