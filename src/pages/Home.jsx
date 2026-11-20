import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import Hero from '../components/Hero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import RuledList from '../components/RuledList.jsx';
import { site } from '../data/site.js';
import { occasions } from '../data/occasions.js';
import { capabilities } from '../data/services.js';

import heroMarquee from '../assets/images/hero-marquee.jpg';
import culturalDancers from '../assets/images/cultural-dancers.jpg';
import mehendi from '../assets/images/mehendi.jpg';
import catering from '../assets/images/catering.jpg';
import dj from '../assets/images/dj.jpg';
import jungleCake from '../assets/images/jungle-cake.jpg';
import headTable from '../assets/images/head-table.jpg';

const PROMISES = [
  {
    title: 'No middlemen',
    text: 'You speak to the people who run your event, from the first call to the last guest leaving.',
  },
  {
    title: 'Fresh energy, real expertise',
    text: 'New concepts for every celebration, delivered by a team with years of professional practice behind it.',
  },
  {
    title: 'One team, end to end',
    text: 'Decor, catering, styling, entertainment, media and transport handled under a single plan.',
  },
];

const GALLERY = [
  { src: mehendi, alt: 'Bride showing the mehendi on her hands' },
  { src: catering, alt: 'Uniformed catering team at a buffet counter' },
  { src: dj, alt: 'DJ performing at a wedding reception' },
  { src: jungleCake, alt: 'Jungle-theme two-tier birthday cake' },
  { src: headTable, alt: 'Head table dressed with a floral runner and drapes' },
];

export default function Home() {
  usePageMeta(
    null,
    'Eventora plans weddings, engagements, birthdays, naming ceremonies, anniversaries and get-togethers in Calicut, Kerala. Decor, catering, styling, entertainment, media and logistics under one planner.'
  );

  return (
    <>
      <Hero
        image={heroMarquee}
        eyebrow="Event management · Calicut, Kerala"
        title={
          <>
            Your vision,
            <br />
            our perfection.
          </>
        }
        lede="We bring your dream events to life with seamless execution, creative concepts and complete peace of mind."
      >
        <div className="actions" style={{ paddingTop: 6 }}>
          <Link to="/contact" className="btn btn--gold">
            Start planning
          </Link>
          <a href="#occasions" className="link-caps link-caps--on-ink">
            See what we do
          </a>
        </div>
        <p className="serif-italic" style={{ fontSize: 18, color: 'var(--gold-soft)', marginTop: 10 }}>
          {site.directLine}
        </p>
      </Hero>

      {/* The Eventora Way */}
      <section className="section section--ivory">
        <div className="wrap stack stack--lg">
          <div className="centered">
            <span className="eyebrow">The Eventora way</span>
            <h2 className="h2">Pure passion, careful planning, modern perfection.</h2>
            <hr className="hairline" />
            <p className="body" style={{ fontSize: 17.5 }}>
              At Eventora, we believe that creating extraordinary celebrations isn&apos;t about old
              portfolios. It is driven by pure passion, careful planning and modern perfection. We
              bring fresh energy and style to every event, backed by years of professional
              expertise. When you choose us there are no middlemen. You work directly with dedicated
              professionals who treat your special day as their own, and we turn your vision into a
              smooth, stress-free reality.
            </p>
          </div>
          <RuledList items={PROMISES} columns="occasions" />
        </div>
      </section>

      {/* Occasions */}
      <section className="section section--sand" id="occasions">
        <div className="wrap">
          <SectionHead
            eyebrow="Our services"
            title="Six kinds of day, one standard."
            aside="From a close family gathering to a thousand-guest wedding, every occasion gets the same planning discipline and the same dedicated team."
          />
          <div className="grid grid--occasions">
            {occasions.map((occasion) => (
              <Link key={occasion.name} to={occasion.to} className="occasion">
                <div className="occasion__media">
                  <img src={occasion.image} alt={occasion.alt} loading="lazy" />
                </div>
                <div className="stack stack--sm">
                  <h3 className="h3">{occasion.name}</h3>
                  <p className="body--sm">{occasion.blurb}</p>
                  <span className="occasion__more">View service</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section--ink" id="capabilities">
        <div className="wrap">
          <SectionHead
            eyebrow="Under one roof"
            title="Eight departments, one point of contact."
            aside="Nothing is sub-contracted away from you. Each department reports into the same planner, so the timeline holds."
          />
          <RuledList items={capabilities} columns="capabilities" />
        </div>
      </section>

      {/* Kerala traditions */}
      <section className="section section--ivory">
        <div className="wrap split">
          <img
            className="landscape"
            src={culturalDancers}
            alt="Five dancers in traditional Kerala costume performing on stage"
            loading="lazy"
          />
          <div className="stack">
            <span className="eyebrow">Kerala, properly</span>
            <h2 className="h2">The traditions that make the day feel like home.</h2>
            <p className="body">
              Chenda melam at the entrance, nadaswaram and thalam through the ceremony, Kathakali,
              Mohiniyattam and Theyyam on stage. We book the troupes, brief them on your running
              order and cue them, so each ritual lands at the right moment instead of whenever the
              stage is free.
            </p>
            <p className="body">
              The same care goes into the grand entry: bridal escorts, flower showers, smoke and
              bubble effects, and a sadhya served the way your family serves it.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery" aria-label="Recent work">
        {GALLERY.map((item) => (
          <img key={item.alt} src={item.src} alt={item.alt} loading="lazy" />
        ))}
      </section>

      {/* Enquiry */}
      <section className="section section--blush">
        <div className="wrap split split--wide-media split--top">
          <div className="stack">
            <span className="eyebrow">Enquiries</span>
            <h2 className="h2">Tell us about your celebration.</h2>
            <p className="body" style={{ maxWidth: '46ch' }}>
              Send us the date, the guest count and the kind of day you have in mind. You will hear
              back from the planner who would actually run it.
            </p>
            <Link to="/contact" className="btn btn--ink" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
              Send an enquiry
            </Link>
          </div>

          <div className="stack stack--lg">
            <div className="detail">
              <span className="detail__label">Call or WhatsApp</span>
              <a href={site.phoneHref} className="detail__value tnum">
                {site.phoneDisplay}
              </a>
            </div>
            <div className="detail">
              <span className="detail__label">Office</span>
              <address style={{ fontStyle: 'normal', fontSize: 16, lineHeight: 1.6, color: '#3b3127' }}>
                {site.address.lines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div className="detail">
              <span className="detail__label">Follow</span>
              <div className="actions" style={{ gap: '10px 22px' }}>
                {site.social.map((item) => (
                  <a key={item.label} href={item.href} className="link-caps">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
