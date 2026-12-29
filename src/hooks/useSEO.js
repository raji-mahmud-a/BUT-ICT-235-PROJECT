import { useEffect } from 'react';

const SITE_NAME = 'Bells University of Technology';
const FALLBACK_ORIGIN = 'https://www.bellsuniversity.edu.ng';
const DEFAULT_DESCRIPTION =
  "Explore Bells University of Technology (BellsTech), Ota — Nigeria's first private university of technology, offering accredited engineering, computing, science, environmental, management and agricultural programmes.";
const DEFAULT_IMAGE = '/images/bells-main-gate.png';

function getSiteOrigin() {
  if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
    return window.location.origin;
  }
  return (import.meta.env.VITE_SITE_URL || FALLBACK_ORIGIN).replace(/\/$/, '');
}

function toAbsoluteUrl(value, origin) {
  if (/^https?:\/\//i.test(value)) return value;
  return `${origin}${value.startsWith('/') ? value : `/${value}`}`;
}

function upsertMeta(selector, attrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Keeps document metadata in sync with the active route:
 * title, description, canonical, Open Graph, Twitter cards, robots and per-page JSON-LD.
 */
export function useSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_IMAGE,
  imageAlt,
  type = 'website',
  keywords,
  noindex = false,
  jsonLd,
}) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const origin = getSiteOrigin();
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | Nigeria's First Private University of Technology`;
    const fullUrl = toAbsoluteUrl(path, origin);
    const fullImage = toAbsoluteUrl(image, origin);

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    if (keywords) {
      upsertMeta('meta[name="keywords"]', { name: 'keywords' }, keywords);
    }
    upsertMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
    );

    // Open Graph
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, type);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, fullUrl);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, fullImage);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME);
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, 'en_NG');
    if (imageAlt) {
      upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, imageAlt);
    }

    // Twitter / X
    upsertMeta(
      'meta[name="twitter:card"]',
      { name: 'twitter:card' },
      'summary_large_image'
    );
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, fullImage);

    // Canonical URL
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // Per-page structured data
    const existingLd = document.head.querySelector('script[data-seo="page"]');
    if (existingLd) existingLd.remove();
    if (jsonLdString) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.seo = 'page';
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }

    return () => {
      document.head.querySelector('script[data-seo="page"]')?.remove();
    };
  }, [title, description, path, image, imageAlt, type, keywords, noindex, jsonLdString]);
}
