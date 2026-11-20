import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import RuledList from '../components/RuledList.jsx';
import { site } from '../data/site.js';
import { enquirySteps } from '../data/services.js';
import catering from '../assets/images/catering.jpg';

const OCCASIONS = [
  'Wedding',
  'Engagement',
  'Birthday',
  'Naming ceremony',
  'Anniversary',
  'Get-together or reunion',
];

const EMPTY = {
  name: '',
  phone: '',
  occasion: OCCASIONS[0],
  date: '',
  guests: '',
  venue: '',
  message: '',
};

// Set VITE_FORM_ENDPOINT in .env to POST enquiries somewhere (Formspree, Basin,
// your own handler). With no endpoint the form hands off to WhatsApp instead.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!/^[\d\s+()-]{8,}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a phone number we can reach you on.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'A line or two about the event helps us plan.';
  }
  return errors;
}

function composeMessage(v) {
  return [
    `Enquiry from ${v.name.trim()}`,
    `Occasion: ${v.occasion}`,
    v.date && `Date: ${v.date}`,
    v.guests && `Guests: ${v.guests}`,
    v.venue && `Venue: ${v.venue.trim()}`,
    `Phone: ${v.phone.trim()}`,
    '',
    v.message.trim(),
  ]
    .filter(Boolean)
    .join('\n');
}

export default function Contact() {
  usePageMeta(
    'Contact',
    'Talk to the planner who would run your event. Call or WhatsApp 7012 744 244, or send an enquiry with your date, guest count and venue.'
  );

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [busy, setBusy] = useState(false);

  const update = (field) => (event) => {
    setValues((v) => ({ ...v, [field]: event.target.value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  async function onSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = document.getElementById(`ev-${Object.keys(found)[0]}`);
      if (first) first.focus();
      return;
    }

    const text = composeMessage(values);

    if (ENDPOINT) {
      setBusy(true);
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        setSent(res.ok ? 'posted' : 'failed');
      } catch {
        setSent('failed');
      } finally {
        setBusy(false);
      }
      return;
    }

    window.open(`${site.whatsappHref}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent('whatsapp');
  }

  const field = (name) => `field${errors[name] ? ' field--invalid' : ''}`;

  return (
    <>
      <section className="section section--ivory" style={{ paddingBottom: 0 }}>
        <div className="wrap stack">
          <span className="eyebrow eyebrow--rule">Enquiries</span>
          <h1 className="display" style={{ maxWidth: '16ch' }}>
            Tell us about your celebration.
          </h1>
          <p className="lede" style={{ maxWidth: '56ch' }}>
            You reach the planner directly. No call centre, no middlemen, no being handed around
            three people before someone answers the question.
          </p>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="wrap split split--wide-media split--top">
          <form className="form" onSubmit={onSubmit} noValidate>
            <h2 className="h3">Enquiry form</h2>

            <div className="form-row">
              <div className={field('name')}>
                <label htmlFor="ev-name">Your name</label>
                <input
                  id="ev-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'ev-name-error' : undefined}
                />
                {errors.name && (
                  <span className="field__error" id="ev-name-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className={field('phone')}>
                <label htmlFor="ev-phone">Phone or WhatsApp</label>
                <input
                  id="ev-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={update('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'ev-phone-error' : undefined}
                />
                {errors.phone && (
                  <span className="field__error" id="ev-phone-error">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="ev-occasion">Occasion</label>
                <select id="ev-occasion" name="occasion" value={values.occasion} onChange={update('occasion')}>
                  {OCCASIONS.map((occasion) => (
                    <option key={occasion}>{occasion}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="ev-date">Event date</label>
                <input id="ev-date" name="date" type="date" value={values.date} onChange={update('date')} />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="ev-guests">Approximate guests</label>
                <input
                  id="ev-guests"
                  name="guests"
                  type="number"
                  min="1"
                  step="10"
                  value={values.guests}
                  onChange={update('guests')}
                />
              </div>

              <div className="field">
                <label htmlFor="ev-venue">Venue or town</label>
                <input id="ev-venue" name="venue" type="text" value={values.venue} onChange={update('venue')} />
              </div>
            </div>

            <div className={field('message')}>
              <label htmlFor="ev-message">What do you have in mind?</label>
              <textarea
                id="ev-message"
                name="message"
                rows="5"
                value={values.message}
                onChange={update('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'ev-message-error' : undefined}
              />
              {errors.message && (
                <span className="field__error" id="ev-message-error">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="actions">
              <button type="submit" className="btn btn--ink" disabled={busy}>
                {busy ? 'Sending…' : 'Send enquiry'}
              </button>
              <span className="form__note">
                Or message us on WhatsApp at {site.phoneDisplay}.
              </span>
            </div>

            <div className="form__status" role="status" aria-live="polite">
              {sent === 'whatsapp' && (
                <p className="body--sm">
                  Your enquiry is ready in WhatsApp — press send there and we will have it. If the
                  tab did not open, call us on {site.phoneDisplay}.
                </p>
              )}
              {sent === 'posted' && (
                <p className="body--sm">
                  Thank you. Your enquiry is with us and the planner will call you back.
                </p>
              )}
              {sent === 'failed' && (
                <p className="body--sm">
                  That did not go through. Please call or WhatsApp us on {site.phoneDisplay} and we
                  will pick it up straight away.
                </p>
              )}
            </div>
          </form>

          <div className="stack stack--lg">
            <div className="detail">
              <span className="detail__label">Call or WhatsApp</span>
              <a href={site.phoneHref} className="detail__value tnum">
                {site.phoneDisplay}
              </a>
            </div>

            <div className="detail">
              <span className="detail__label">Office</span>
              <address style={{ fontStyle: 'normal', fontSize: 16, lineHeight: 1.62, color: '#3b3127' }}>
                {site.address.lines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
                <span style={{ display: 'block' }}>Kerala, India</span>
              </address>
            </div>

            <div className="detail">
              <span className="detail__label">Follow</span>
              <div className="actions" style={{ gap: '10px 20px' }}>
                {site.social.map((item) => (
                  <a key={item.label} href={item.href} className="link-caps">
                    {item.label}
                  </a>
                ))}
              </div>
              <p className="body--sm" style={{ fontSize: 13.5 }}>
                Instagram and Facebook handles to be supplied.
              </p>
            </div>

            <img
              src={catering}
              alt="Eventora catering team at a buffet counter"
              style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap stack stack--lg">
          <h2 className="h2">What happens after you send it.</h2>
          <RuledList items={enquirySteps} columns="steps" numbered />
        </div>
      </section>
    </>
  );
}
