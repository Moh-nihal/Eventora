import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';

export default function NotFound() {
  usePageMeta('Page not found', 'That page does not exist on the Eventora website.');

  return (
    <section className="section section--ivory">
      <div className="wrap notfound">
        <span className="eyebrow eyebrow--rule">404</span>
        <h1 className="h2">That page has moved on to the next celebration.</h1>
        <p className="body" style={{ maxWidth: '46ch' }}>
          The link you followed does not exist. Start again from the home page, or call us and we
          will point you at the right thing.
        </p>
        <div className="actions">
          <Link to="/" className="btn btn--ink">
            Back to home
          </Link>
          <Link to="/contact" className="link-caps">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
