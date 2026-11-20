import usePageMeta from '../hooks/usePageMeta.js';
import Hero from '../components/Hero.jsx';
import RuledList from '../components/RuledList.jsx';
import CtaBand from '../components/CtaBand.jsx';
import {
  birthdayInclusions,
  anniversaryInclusions,
  reunionInclusions,
} from '../data/services.js';

import birthdayArch from '../assets/images/birthday-arch.jpg';
import babyShoot from '../assets/images/baby-shoot.jpg';
import jungleCake from '../assets/images/jungle-cake.jpg';
import anniversary from '../assets/images/anniversary.jpg';
import reunion from '../assets/images/reunion.jpg';

const SECTIONS = [
  { id: 'birthdays', label: 'Birthdays & namings' },
  { id: 'anniversaries', label: 'Anniversaries' },
  { id: 'reunions', label: 'Reunions & get-togethers' },
];

export default function Celebrations() {
  usePageMeta(
    'Celebrations',
    'Birthdays, naming ceremonies, milestone anniversaries, reunions and family get-togethers planned across Calicut and Kerala: decor, cakes, anchors, catering, entertainment and keepsakes.'
  );

  return (
    <>
      <Hero
        image={birthdayArch}
        variant="page"
        breadcrumb="Celebrations"
        title="Birthdays, namings, anniversaries, reunions"
        lede="The smaller days matter as much as the big one. Same planner, same crews, scaled to the room you have."
      />

      <nav className="subnav" aria-label="On this page">
        <div className="wrap subnav__inner">
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Birthdays & naming ceremonies */}
      <section className="section section--ivory" id="birthdays">
        <div className="wrap split split--wide-text split--top">
          <div className="stack">
            <img
              className="landscape"
              src={babyShoot}
              alt="First birthday photoshoot set with letter blocks and teddy bears"
              loading="lazy"
            />
            <img className="portrait" src={jungleCake} alt="Jungle-theme two-tier birthday cake" loading="lazy" />
          </div>
          <div className="stack stack--lg">
            <div className="stack">
              <span className="eyebrow">Magical</span>
              <h2 className="h2">Birthdays &amp; naming ceremonies</h2>
              <p className="body" style={{ maxWidth: '58ch' }}>
                Cartoon or aesthetic, loud or quiet, a cradle ceremony or a first birthday. We build
                the set, run the rituals and keep the children busy while the adults eat.
              </p>
            </div>
            <RuledList items={birthdayInclusions} columns="capabilities" />
          </div>
        </div>
      </section>

      {/* Anniversaries */}
      <section className="section section--sand" id="anniversaries">
        <div className="wrap split split--wide-media split--top">
          <div className="stack stack--lg">
            <div className="stack">
              <span className="eyebrow">Milestones</span>
              <h2 className="h2">Wedding anniversaries</h2>
              <p className="body" style={{ maxWidth: '58ch' }}>
                Built around the years behind it. Memory walls, the photographs nobody has printed
                yet, and a film that tells the story properly.
              </p>
            </div>
            <RuledList items={anniversaryInclusions} columns="capabilities" />
          </div>
          <img
            className="portrait"
            src={anniversary}
            alt="Couple at a sixth anniversary setup with a neon sign and tiered cake"
            loading="lazy"
          />
        </div>
      </section>

      {/* Reunions */}
      <section className="section section--ivory" id="reunions">
        <div className="wrap split split--wide-text split--top">
          <img
            className="portrait"
            src={reunion}
            alt="Family reunion backdrop with balloons, barrels and hanging foliage"
            loading="lazy"
          />
          <div className="stack stack--lg">
            <div className="stack">
              <span className="eyebrow">Together again</span>
              <h2 className="h2">Reunions &amp; family get-togethers</h2>
              <p className="body" style={{ maxWidth: '58ch' }}>
                Resort, hall or lawn. We take the booking, the seating, the sadhya and the games off
                the one cousin who always ends up doing all of it.
              </p>
            </div>
            <RuledList items={reunionInclusions} columns="capabilities" />
          </div>
        </div>
      </section>

      <CtaBand
        title="Small room or full hall, same team."
        text="Tell us the date, the guest count and the budget you are working to. We will plan to it."
      />
    </>
  );
}
