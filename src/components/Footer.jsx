import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

const OCCASION_LINKS = [
  { label: 'Weddings & engagements', to: '/weddings' },
  { label: 'Birthdays & naming ceremonies', to: '/celebrations#birthdays' },
  { label: 'Anniversaries', to: '/celebrations#anniversaries' },
  { label: 'Get-togethers', to: '/celebrations#reunions' },
];

const SERVICE_LINKS = [
  'Decor & staging',
  'Catering',
  'Bridal styling',
  'Entertainment',
  'Photography & film',
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <span className="footer__wordmark">{site.name}</span>
          <span className="serif-italic" style={{ fontSize: 16, color: 'rgba(252,247,238,0.82)' }}>
            {site.tagline.toLowerCase().replace(/^./, (c) => c.toUpperCase())}.
          </span>
        </div>

        <div className="footer__col">
          <span className="footer__heading">Occasions</span>
          {OCCASION_LINKS.map((link) => (
            <Link key={link.label} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer__col">
          <span className="footer__heading">Services</span>
          {SERVICE_LINKS.map((label) => (
            <Link key={label} to="/#capabilities">
              {label}
            </Link>
          ))}
        </div>

        <div className="footer__col">
          <span className="footer__heading">Reach us</span>
          <a href={site.phoneHref} className="tnum">
            {site.phoneDisplay}
          </a>
          <address style={{ fontStyle: 'normal', fontSize: 15, lineHeight: 1.6 }}>
            {site.address.lines.map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </address>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', marginTop: 4 }}>
            {site.social.map((item) => (
              <a key={item.label} href={item.href} style={{ fontSize: 14 }}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__legal">
        <div className="wrap footer__legal-inner">
          <span>
            © {new Date().getFullYear()} {site.name}, {site.address.city}.
          </span>
          <span>
            Weddings · Engagements · Birthdays · Anniversaries · Naming ceremonies · Get-togethers
          </span>
        </div>
      </div>
    </footer>
  );
}
