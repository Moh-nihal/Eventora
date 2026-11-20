import { useEffect } from 'react';

const BASE_TITLE = 'Eventora';

/** Finds a meta tag by attribute pair, creating it if the page has none. */
function meta(attr, key) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  return tag;
}

/** Sets the document title and description for a page. */
export default function usePageMeta(title, description) {
  useEffect(() => {
    const full = title ? `${title} — ${BASE_TITLE}` : BASE_TITLE;
    document.title = full;
    meta('property', 'og:title').setAttribute('content', full);

    if (description) {
      meta('name', 'description').setAttribute('content', description);
      meta('property', 'og:description').setAttribute('content', description);
    }
  }, [title, description]);
}
