/* Production SEO guard for the static runtime. Keeps metadata correct when
 * the client-side renderer changes routes without a full page reload. */
(function () {
  const pages = {
    '/': ['Piano Lessons in Singapore | Odelia Piano House', 'Personalised piano lessons for children and adults at Odelia Piano House in Singapore. Enquire about a trial lesson.'],
    '/about-odelia/': ['About Odelia Piano House | Piano Teacher in Singapore', 'Meet Odelia, her teaching approach and the ideas shaping piano lessons for children and adults in Singapore.'],
    '/studio-life-pedagogy/': ['Piano Teaching Approach | Odelia Piano House', 'Learn how Odelia Piano House builds confident, independent pianists through structured, thoughtful lessons.'],
    '/piano-lessons/': ['Piano Lessons for Children and Adults | Odelia Piano House', 'Explore piano lessons for children, teens and adults at Odelia Piano House in Singapore.'],
    '/house-rules/': ['Piano Lesson Policies and FAQs | Odelia Piano House', 'Read practical information about attendance, practice, make-up lessons and piano lesson arrangements.'],
    '/contact/': ['Contact Odelia Piano House | Piano Lessons in Singapore', 'Enquire about piano lessons or a trial lesson at Odelia Piano House in Singapore.']
  };
  const origin = window.location.origin;
  const path = window.location.pathname.endsWith('/') ? window.location.pathname : window.location.pathname + '/';
  const [title, description] = pages[path] || pages['/'];
  const canonical = origin + (path === '/' ? '/' : path);
  const setMeta = (selector, attr, value) => {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, selector.match(/\[([^=]+)=/)?.[1] || 'name'); el.setAttribute(selector.match(/\[([^=]+)="([^"]+)"/)?.[1] || 'description', selector.match(/\[([^=]+)="([^"]+)"/)?.[2] || 'description'); document.head.appendChild(el); }
    el.content = value;
  };
  const apply = () => {
    document.title = title;
    setMeta('meta[name="description"]', 'name', description);
    setMeta('meta[name="robots"]', 'name', 'index, follow, max-image-preview:large');
    setMeta('meta[property="og:title"]', 'property', title);
    setMeta('meta[property="og:description"]', 'property', description);
    setMeta('meta[property="og:url"]', 'property', canonical);
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = canonical;
    let schema = document.getElementById('odelia-local-business');
    if (!schema) { schema = document.createElement('script'); schema.id = 'odelia-local-business'; schema.type = 'application/ld+json'; document.head.appendChild(schema); }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'MusicSchool', '@id': origin + '/#music-school',
      name: 'Odelia Piano House', url: origin + '/', image: origin + '/images/odelia-logo.jpeg',
      telephone: '+65 8030 5299', address: { '@type': 'PostalAddress', addressLocality: 'Singapore', addressCountry: 'SG' },
      areaServed: 'Singapore', sameAs: ['https://www.instagram.com/odeliapianohouse']
    });
  };
  apply();
  // main.js runs after this classic script and updates the head once. A
  // MutationObserver here would observe our own JSON-LD rewrite and recurse
  // indefinitely, freezing embedded previews. Full-page route links reload
  // this script, so one deferred re-application is sufficient.
  setTimeout(apply, 0);
})();
