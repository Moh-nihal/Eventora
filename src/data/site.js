// Single source of truth for the company's details.
// Everything the client might want to change lives here.

export const site = {
  name: 'Eventora',
  tagline: 'Creating Moments, Defining Memories',
  directLine: 'You are in direct touch with the professionals.',

  phoneDisplay: '7012 744 244',
  phoneHref: 'tel:+917012744244',
  whatsappHref: 'https://wa.me/917012744244',

  address: {
    lines: ['191/A7, P P Tower', 'Poocherikunnu, Feroke Road', 'Calicut Dt. — 673 328'],
    oneLine: '191/A7, P P Tower, Poocherikunnu, Feroke Road, Calicut 673 328',
    city: 'Calicut',
  },

  // Add Instagram and Facebook here once the profile URLs are confirmed.
  social: [
    { label: 'WhatsApp', href: 'https://wa.me/917012744244' },
  ],
};

// `hash` links jump to a section, so they never show as the active page.
export const navLinks = [
  { label: 'Weddings', to: '/weddings' },
  { label: 'Celebrations', to: '/celebrations' },
  { label: 'What we do', to: '/#capabilities', hash: true },
  { label: 'Contact', to: '/contact' },
];
