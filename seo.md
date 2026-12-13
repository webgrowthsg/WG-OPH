# SEO foundation

This site ships with a static SEO foundation: six routes, unique metadata per
route, a sitemap and robots.txt. Nothing here invents a production domain —
the canonical origin is a placeholder until launch.

## Configured today

- **Unique title + meta description per route** — defined in
  `src/data/siteContent.ts` under `pageMeta`, applied by
  `src/components/Seo.tsx` on every render.
- **One H1 per page** — each page component has exactly one `<h1>`.
- **Canonical link + Open Graph / Twitter tags** — set per route,
  built from `CANONICAL_DOMAIN`.
- **Sitemap** — `public/sitemap.xml`, covering exactly the six routes.
- **Robots** — `public/robots.txt`, allowing all crawlers and pointing at
  the sitemap.
- **Descriptive alt text on every image** — defined alongside each image in
  `siteContent.ts`.

## Before launch — two placeholder values to replace

The canonical domain appears in exactly two places. Replace both together:

1. `CANONICAL_DOMAIN` in `src/data/siteContent.ts`
   (used for canonical links, social tags — and, via the component, nothing else).
2. The six `<loc>` URLs in `public/sitemap.xml` and the `Sitemap:` line in
   `public/robots.txt` (static files, so they must be edited directly).

Current placeholder: `https://www.example-piano-studio.com`

## Adding Google Search Console verification later

1. Verify the domain in [Google Search Console](https://search.google.com/search-console).
   The recommended method for this site is the **HTML tag** method.
2. Choose the `<meta name="google-site-verification" content="...">` tag
   Search Console gives you.
3. Add it to `index.html` inside `<head>` — the file is the single static
   shell for all six routes, so one placement covers the whole site.
4. Redeploy, then click **Verify** in Search Console.
5. Once verified, submit `https://YOUR-DOMAIN/sitemap.xml` under **Sitemaps**.

## Notes

- This is a client-rendered React app. Titles and descriptions are set in the
  document head at runtime, which Google handles, but if search indexing
  becomes a priority a static pre-render (e.g. `vite-plugin-ssr` or moving to
  SSR) can be added later without changing the content structure.
- Do not add city/region keywords to copy or metadata until the real teaching
  location is confirmed.
