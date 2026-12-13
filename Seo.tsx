import { useEffect } from 'react';
import { CANONICAL_DOMAIN, pageMeta, SITE_NAME } from '@/data/siteContent';

interface SeoProps {
  /** Route path, e.g. "/" or "/about" — used to look up unique metadata */
  path: string;
}

/**
 * Sets per-route document title, meta description, canonical link and
 * basic social tags. The canonical origin comes from
 * CANONICAL_DOMAIN in siteContent.ts — configure it once, at launch,
 * and verify Search Console as described in docs/seo.md.
 */
function Seo({ path }: SeoProps) {
  const meta = pageMeta[path] ?? {
    title: SITE_NAME,
    description: 'Piano lessons for children and adults.',
  };

  useEffect(() => {
    document.title = meta.title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);

    const url = `${CANONICAL_DOMAIN}${path === '/' ? '' : path}`;
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    setMeta('property', 'og:url', url);
  }, [path, meta.title, meta.description]);

  return null;
}

export default Seo;
