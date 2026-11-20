import { Link } from 'react-router-dom';

/**
 * The photographic band at the top of a page.
 * `variant="page"` is the shorter one used on inner pages.
 */
export default function Hero({ image, variant, eyebrow, breadcrumb, title, lede, children }) {
  return (
    <section
      className={`hero${variant === 'page' ? ' hero--page' : ''}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="hero__scrim" />
      <div className="wrap hero__inner">
        <div className="hero__content">
          {breadcrumb && (
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link> <span aria-hidden="true">/</span>{' '}
              <span>{breadcrumb}</span>
            </nav>
          )}
          {eyebrow && <span className="eyebrow eyebrow--rule">{eyebrow}</span>}
          <h1 className="display">{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
