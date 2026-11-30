import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const SERVICE_SLUGS = [
  'crime-scene-cleanup',
  'blood-bodily-fluid-cleanup',
  'unattended-death-cleanup',
  'hoarding-cleanup',
  'sewage-contamination-cleanup',
  'infectious-disease-decontamination',
  'hazardous-waste-removal',
  'commercial-biohazard-cleaning',
  'drywall-cleaning',
];

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  '/brokerage-financing',
  '/emergency',
  '/service-areas',
  '/reviews',
  '/faq',
  '/contact',
  '/request-quote',
  '/book-consultation',
  '/pay',
  '/privacy',
  '/terms',
];

const ALL_PRERENDER_ROUTES = [...PUBLIC_ROUTES, '/pay/success', '/pay/cancel'];

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const entryPath = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(entryPath);

  for (const route of ALL_PRERENDER_ROUTES) {
    const { html, headTags } = render(route);
    let pageHtml = template
      .replace(/<title>.*?<\/title>/i, '')
      .replace('</head>', `    ${headTags}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
  }

  // Generate sitemap.xml
  const siteUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || 'https://360brokersllc.com').replace(
    /\/$/,
    ''
  );
  const today = new Date().toISOString().split('T')[0];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PUBLIC_ROUTES.map(
  (route) => `  <url>
    <loc>${siteUrl}${route === '/' ? '/' : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : route.startsWith('/services/') ? '0.8' : '0.7'}</priority>
  </url>`
).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // Generate robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /pay/success
Disallow: /pay/cancel

Sitemap: ${siteUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  // Clean up dist-ssr
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Prerendered ${ALL_PRERENDER_ROUTES.length} routes + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
