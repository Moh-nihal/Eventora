// Single source of truth for the company's details.
// Everything the client might want to change lives here.

export const site = {
  name: 'Eventora',
  tagline: 'Creating Moments, Defining Memories',
  promise: 'Your vision, our perfection.',
  directLine: 'You are in direct touch with the professionals.',

  phoneDisplay: '7012 744 244',
  phoneHref: 'tel:+917012744244',
  whatsappHref: 'https://wa.me/917012744244',

  address: {
    lines: ['191/A7, P P Tower', 'Poocherikunnu, Feroke Road', 'Calicut Dt. — 673 328'],
    oneLine: '191/A7, P P Tower, Poocherikunnu, Feroke Road, Calicut 673 328',
    city: 'Calicut',
    region: 'Kerala',
  },

  // TODO(client): replace with the real profile URLs before launch.
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'WhatsApp', href: 'https://wa.me/917012744244' },
  ],
};

export const navLinks = [
  { label: 'Weddings', to: '/weddings' },
  { label: 'Celebrations', to: '/celebrations' },
  { label: 'What we do', to: '/#capabilities' },
  { label: 'Contact', to: '/contact' },
];
