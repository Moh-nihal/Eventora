import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

/** The blush enquiry band that closes the service pages. */
export default function CtaBand({ title, text }) {
  return (
    <section className="section section--blush">
      <div className="wrap split split--wide-media">
        <div className="stack">
          <h2 className="h2">{title}</h2>
          <p className="body" style={{ maxWidth: '48ch' }}>
            {text}
          </p>
        </div>
        <div className="actions">
          <Link to="/contact" className="btn btn--ink">
            Send an enquiry
          </Link>
          <a href={site.phoneHref} className="detail__value tnum">
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
