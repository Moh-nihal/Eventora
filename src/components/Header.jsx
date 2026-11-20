import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const LINKS = [
  { label: 'Weddings', to: '/weddings' },
  { label: 'Celebrations', to: '/celebrations' },
  { label: 'What we do', to: '/#capabilities', hash: true },
  { label: 'Contact', to: '/contact' },
];

function MenuIcon() {
  return (
    <svg width="24" height="15" viewBox="0 0 24 15" fill="none" aria-hidden="true">
      <path d="M0 1h24M0 7.5h24M0 14h24" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M1 1l18 18M19 1L1 19" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Close the drawer whenever the route changes.
  useEffect(() => setOpen(false), [pathname, hash]);

  // Lock the page behind the drawer, and let Escape close it.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <div className="wrap header__inner">
          <Link to="/" className="header__logo" aria-label="Eventora — home">
            <img src={logo} alt="Eventora, creating moments, defining memories" width="240" height="108" />
          </Link>

          <nav className="nav" aria-label="Primary">
            {LINKS.map((link) =>
              link.hash ? (
                <Link key={link.label} to={link.to} className="nav__link">
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          <Link to="/contact" className="btn btn--ink btn--sm header__cta">
            Plan your event
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {open && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            className="drawer__scrim"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="drawer__panel">
            <div className="drawer__head">
              <img src={logo} alt="Eventora" style={{ height: 40, width: 'auto' }} />
              <button
                type="button"
                className="drawer__close"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="drawer__links" aria-label="Primary">
              {LINKS.map((link) => (
                <Link key={link.label} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link to="/contact" className="btn btn--ink">
              Plan your event
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
