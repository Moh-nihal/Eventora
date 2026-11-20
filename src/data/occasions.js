import mandapam from '../assets/images/mandapam.jpg';
import floralArch from '../assets/images/floral-arch.jpg';
import birthdayArch from '../assets/images/birthday-arch.jpg';
import anniversary from '../assets/images/anniversary.jpg';
import namingCeremony from '../assets/images/naming-ceremony.jpg';
import reunion from '../assets/images/reunion.jpg';

// The six occasions listed on the Eventora brochure's services page.
export const occasions = [
  {
    name: 'Wedding',
    to: '/weddings',
    image: mandapam,
    alt: 'Floral wedding mandapam with gold pillars and a decorated head table',
    blurb:
      'Stage and venue decor, catering, bridal styling, cultural acts and cinematic coverage.',
  },
  {
    name: 'Engagement',
    to: '/weddings',
    image: floralArch,
    alt: 'White floral arch with two chairs set for an engagement ceremony',
    blurb:
      'Intimate stage settings, floral arches, mood lighting and a menu built around the two families.',
  },
  {
    name: 'Birthday',
    to: '/celebrations#birthdays',
    image: birthdayArch,
    alt: 'Balloon and foliage arch set up for a first birthday party',
    blurb:
      'Themed backdrops, custom cakes, live food counters, anchors and games for every age.',
  },
  {
    name: 'Anniversary',
    to: '/celebrations#anniversaries',
    image: anniversary,
    alt: 'Sixth wedding anniversary setup with a tiered cake, candles and a neon sign',
    blurb:
      'Nostalgic memory walls, retro live music, multi-tier cakes and a love-story film.',
  },
  {
    name: 'Naming ceremony',
    to: '/celebrations#birthdays',
    image: namingCeremony,
    alt: 'Naming ceremony backdrop with a butterfly nameboard and balloon garland',
    blurb:
      'Floral cradle setups, name reveals, ritual guidance and a photographer who knows the order of things.',
  },
  {
    name: 'Get-together',
    to: '/celebrations#reunions',
    image: reunion,
    alt: 'Family reunion backdrop with balloons, barrels and hanging foliage',
    blurb:
      'Resort and lawn setups, ice-breaker games, Kerala sadhya and a highlights reel to take home.',
  },
];
