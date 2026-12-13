import {readFile, writeFile} from 'node:fs/promises';

const domain = process.argv[2] || process.env.PRODUCTION_DOMAIN;
if (!domain || !/^https:\/\/[^/]+\/?$/.test(domain)) {
  console.error('Usage: node scripts/prepare-production.mjs https://your-domain.example');
  process.exit(2);
}
const base = domain.replace(/\/$/, '');
for (const file of ['public/robots.txt', 'public/sitemap.xml']) {
  const text = await readFile(file, 'utf8');
  await writeFile(file, text.replaceAll('https://REPLACE_WITH_PRODUCTION_DOMAIN', base));
}
console.log(`Production domain applied to robots.txt and sitemap.xml: ${base}`);
