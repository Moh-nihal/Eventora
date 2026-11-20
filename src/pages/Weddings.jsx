import usePageMeta from '../hooks/usePageMeta.js';
import Hero from '../components/Hero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import RuledList from '../components/RuledList.jsx';
import CtaBand from '../components/CtaBand.jsx';
import { weddingInclusions, runningOrder } from '../data/services.js';

import mandapam from '../assets/images/mandapam.jpg';
import mehendi from '../assets/images/mehendi.jpg';
import banquetHall from '../assets/images/banquet-hall.jpg';

export default function Weddings() {
  usePageMeta(
    'Weddings & Engagements',
    'Grand wedding and engagement planning in Calicut: stage and venue decor, catering, bridal styling, cultural acts, entertainment, cinematic media and logistics under one planner.'
  );

  return (
    <>
      <Hero
        image={mandapam}
        variant="page"
        breadcrumb="Weddings & engagements"
        title="Grand weddings & engagements"
        lede="Nine departments, one planner, and a running order rehearsed before the first guest arrives."
      />

      <section className="section section--ivory">
        <div className="wrap split">
          <h2 className="h2">
            A wedding is not one event. It is twenty things that have to agree with each other.
          </h2>
          <div className="stack">
            <p className="body">
              Decor crews, the kitchen, the makeup team, the melam, the DJ, the camera unit and the
              cars all want the same thirty minutes. Our job is to make sure they never ask for it
              at once.
            </p>
            <p className="body">
              You get one planner who holds the whole schedule, and direct numbers for every
              department behind them. No middlemen, no being handed around.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <SectionHead eyebrow="What is included" title="Everything the day needs." />
          <RuledList items={weddingInclusions} columns="inclusions" />
        </div>
      </section>

      <section className="section section--ivory">
        <div className="wrap split split--wide-media split--top">
          <figure className="figure">
            <img src={banquetHall} alt="Banquet hall set with white chair covers and floral centrepieces" loading="lazy" />
            <figcaption>
              Banquet layout planned to the guest count, not to the hall&apos;s default seating.
            </figcaption>
          </figure>
          <figure className="figure">
            <img src={mehendi} alt="Bride showing her mehendi" loading="lazy" />
            <figcaption>Customised mehendi, styled with the costume rather than separately.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap">
          <SectionHead
            eyebrow="The running order"
            title="How the day is cued."
            aside="A sample sequence. Yours is built around your rituals, your muhurtham and your venue's rules."
          />
          <RuledList items={runningOrder} columns="steps" numbered />
        </div>
      </section>

      <CtaBand
        title="Have a date in mind?"
        text="Send the date, venue and guest count. We will come back with a concept and a costed plan."
      />
    </>
  );
}
