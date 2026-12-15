import { useEffect } from 'react';

const SITE = 'Anubhav Raval';
const DEFAULT_DESC = 'Explore the books and literary projects of author Anubhav Raval.';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); }
  el.href = href;
}

/** Sets page title, description, canonical URL and social-preview tags. */
export function usePageMeta(title?: string, description?: string, image?: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE}` : `${SITE} | Official Author Website`;
    const desc = (description || DEFAULT_DESC).replace(/\s+/g, ' ').trim().slice(0, 160);
    const url = window.location.origin + window.location.pathname;
    const img = image ? new URL(image, window.location.origin).href : window.location.origin + '/og-default.svg';
    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', img);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', img);
    setCanonical(url);
  }, [title, description, image]);
}
