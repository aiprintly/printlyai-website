// Everything the team still has to confirm lives here.

export const SITE = {
  // Prices are proposals. Keep this false until the team approves them.
  showPrices: false,
  basicPrice: '₹200 per shop, per month',
  proPrice: '₹500 per shop, per month',
  priceFallback: 'Contact us for pilot pricing',

  businessName: 'Contact Us',
  supportEmail: 'printlyai@gmail.com',
};

// Leave a link empty until its page is live. It then shows as plain text, not a dead link.
export const LINKS = {
  vendorLogin: '', // e.g. '/vendor/login'
  terms: '', // e.g. '/terms'
  refund: '', // e.g. '/refund-policy'
  privacy: '#privacy', // change to '/privacy' once the reviewed policy is published
};

export const NAV = [
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];
