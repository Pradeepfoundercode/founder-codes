import fs from 'node:fs';
import path from 'node:path';
import { SEO_DATA } from '../src/constants/seoData.js';
import {
  SERVICE_OFFERING_ROUTES,
  isValidServiceCitySlug,
  parseServiceCitySlug,
} from '../src/constants/serviceCityData.js';

const SITE_URL = 'https://www.foundercodes.com';
const DEFAULT_KEYWORDS =
  'Mobile App Development, Web Development, Digital Marketing, IT Services';

const TECHNOLOGY_SLUGS = [
  'php-developer',
  'laravel-developer',
  'node-developer',
  'react-developer',
  'python-developer',
  'flutter-developer',
  'business-development',
  'dotnet-developer',
  'android-developer',
];

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const titleCaseSlug = (slug) =>
  slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const routeSeoMap = new Map(
  Object.values(SEO_DATA).map((entry) => [entry.path, entry])
);

routeSeoMap.set('/marketing', {
  title: 'Digital Marketing & SEO Services | Founder Code',
  description:
    "Grow your organic traffic, search rankings, and qualified leads with Founder Code's data-driven SEO and digital marketing services.",
  path: '/marketing',
});

const buildAchatSeo = (routePath) => {
  const slug = routePath.replace(/^\/+/, '');
  const match = slug.match(/-in-([a-z-]+)$/i);
  const city = match ? titleCaseSlug(match[1]) : 'Lucknow';
  const prefix = /^top-/i.test(slug) ? 'Top' : 'Best';

  return {
    title: `${prefix} Achat Mobile App Development Company in ${city} | Founder Code`,
    description: `Build a custom voice chat and group messaging app like Achat in ${city} with Founder Code. Real-time audio rooms, gifting, moderation, and scalable mobile development.`,
    path: routePath,
  };
};

const resolveRouteSeo = (rawPath) => {
  const cleanPath = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';

  if (routeSeoMap.has(cleanPath)) {
    return routeSeoMap.get(cleanPath);
  }

  if (cleanPath.startsWith('/technology/')) {
    const slug = cleanPath.replace('/technology/', '').trim();
    const label = titleCaseSlug(slug || 'php-developer');
    return {
      title: `${label} | Founder Code`,
      description: `Hire expert ${label} services from Founder Code for scalable, high-performance web and mobile applications.`,
      path: cleanPath,
    };
  }

  const slug = cleanPath.replace(/^\/+/, '');
  if (
    slug === 'achat' ||
    /^(?:[a-z]+-)?achat-mobile-app-dev(?:e)?lopment-company(?:-in-[a-z-]+)?$/i.test(
      slug
    )
  ) {
    return buildAchatSeo(cleanPath);
  }

  if (
    slug &&
    !slug.includes('/') &&
    !slug.includes('.') &&
    isValidServiceCitySlug(slug)
  ) {
    const parsed = parseServiceCitySlug(slug);
    return {
      title: `Best ${parsed.serviceName} Company in ${parsed.city} | Founder Code`,
      description: parsed.hero.description,
      path: cleanPath,
    };
  }

  return null;
};

const applyRouteSeoToHtml = (html, seoEntry) => {
  if (!seoEntry) return html;

  const canonicalUrl = `${SITE_URL}${seoEntry.path}`;
  const title = escapeHtml(seoEntry.title);
  const description = escapeHtml(seoEntry.description);
  const keywords = escapeHtml(seoEntry.keywords || DEFAULT_KEYWORDS);

  return html
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${description}" />`
    )
    .replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${keywords}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${description}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${description}" />`
    );
};

const getStaticRoutesFromAppRoutes = () => {
  const routesFile = path.resolve(process.cwd(), 'src/routes/AppRoutes.jsx');
  if (!fs.existsSync(routesFile)) return [];

  const content = fs.readFileSync(routesFile, 'utf8');
  const paths = ['/'];
  const regex = /<Route\s+[^>]*path="([^"]+)"/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const routePath = match[1];
    if (
      !routePath ||
      routePath === '/' ||
      routePath === '*' ||
      routePath.includes(':')
    ) {
      continue;
    }
    paths.push(routePath.startsWith('/') ? routePath : `/${routePath}`);
  }

  return paths;
};

const getAllSitemapPaths = () => {
  const allPaths = new Set([
    ...getStaticRoutesFromAppRoutes(),
    ...TECHNOLOGY_SLUGS.map((slug) => `/technology/${slug}`),
    ...Object.values(SERVICE_OFFERING_ROUTES),
  ]);
  return [...allPaths];
};

const buildSitemapXml = () => {
  const today = new Date().toISOString().split('T')[0];
  const urls = getAllSitemapPaths()
    .map((routePath) => {
      const loc = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;
      const priority = routePath === '/' ? '1.0' : '0.8';
      return [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
};

export default function routeSeoPlugin() {
  return {
    name: 'route-seo-html',
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        res.end(buildSitemapXml());
      });
    },
    transformIndexHtml(html, ctx) {
      return applyRouteSeoToHtml(html, resolveRouteSeo(ctx.originalUrl));
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const baseHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseHtmlPath)) return;

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
      const allPaths = new Set([
        ...routeSeoMap.keys(),
        '/achat',
        '/top-achat-mobile-app-devlopment-company-in-noida',
        '/top-achat-mobile-app-devlopment-company-in-lucknow',
        ...TECHNOLOGY_SLUGS.map((slug) => `/technology/${slug}`),
        ...Object.values(SERVICE_OFFERING_ROUTES),
      ]);

      for (const routePath of allPaths) {
        if (!routePath || routePath === '/') continue;
        const seoEntry = resolveRouteSeo(routePath);
        if (!seoEntry) continue;

        const routeDir = path.join(distDir, routePath.replace(/^\/+/, ''));
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(
          path.join(routeDir, 'index.html'),
          applyRouteSeoToHtml(baseHtml, seoEntry),
          'utf8'
        );
      }

      fs.writeFileSync(
        path.join(distDir, 'sitemap.xml'),
        buildSitemapXml(),
        'utf8'
      );
    },
  };
}
