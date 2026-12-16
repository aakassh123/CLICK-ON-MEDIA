import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SERVICES_CATALOG } from '../src/data/servicesCatalog.js';
import { PROJECTS_DATA } from '../src/data/projectsData.js';
import {
  SEO_METADATA,
  SERVICE_TYPE_SEO_OVERRIDES,
  SITE_URL,
  BRAND_NAME,
  BRAND_SHORT,
  buildBreadcrumbSchema
} from '../src/utils/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const PRIMARY_SERVICES = [
  'web-dev',
  'software-dev',
  'social-media',
  'seo',
  'video-editing',
  'ads',
  'graphics-designing',
  'whatsapp-bulk',
  'crm',
  'monetization'
];

const LASTMOD = '2026-12-15';

function clampText(text, maxLen) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteList() {
  const routes = [
    {
      pathSlug: '',
      loc: `${SITE_URL}/`,
      changefreq: 'daily',
      priority: '1.0',
      meta: SEO_METADATA.default,
      breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
      extraNodes: []
    },
    {
      pathSlug: 'portfolio',
      loc: `${SITE_URL}/portfolio`,
      changefreq: 'daily',
      priority: '0.95',
      meta: SEO_METADATA.portfolio,
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Portfolio', url: `${SITE_URL}/portfolio` }
      ],
      extraNodes: []
    },
    {
      pathSlug: 'quote',
      loc: `${SITE_URL}/quote`,
      changefreq: 'weekly',
      priority: '0.90',
      meta: SEO_METADATA.quote,
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Get Free Quote', url: `${SITE_URL}/quote` }
      ],
      extraNodes: []
    },
    {
      pathSlug: 'pr-management',
      loc: `${SITE_URL}/pr-management`,
      changefreq: 'weekly',
      priority: '0.90',
      meta: SEO_METADATA['pr-management'],
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'PR Management', url: `${SITE_URL}/pr-management` }
      ],
      extraNodes: [
        {
          '@type': 'Service',
          '@id': `${SITE_URL}/pr-management#service`,
          name: 'Political PR & Media Management Services',
          serviceType: 'Public Relations and Media Management',
          description: SEO_METADATA['pr-management'].description,
          url: `${SITE_URL}/pr-management`,
          provider: { '@id': `${SITE_URL}/#localbusiness` }
        }
      ]
    }
  ];

  for (const sId of PRIMARY_SERVICES) {
    const s = SERVICES_CATALOG[sId];
    if (!s) continue;
    const sMeta = SEO_METADATA[`service/${sId}`];
    const sUrl = `${SITE_URL}/services/${sId}`;

    routes.push({
      pathSlug: `services/${sId}`,
      loc: sUrl,
      changefreq: 'weekly',
      priority: '0.90',
      meta: sMeta,
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Services', url: `${SITE_URL}/#services` },
        { name: s.title, url: sUrl }
      ],
      extraNodes: [
        {
          '@type': 'Service',
          '@id': `${sUrl}#service`,
          name: `${s.title} in Gorakhpur`,
          serviceType: s.title,
          description: sMeta.description,
          url: sUrl,
          provider: { '@id': `${SITE_URL}/#localbusiness` },
          areaServed: [
            { '@type': 'City', name: 'Gorakhpur' },
            { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' }
          ]
        }
      ]
    });

    for (const cat of s.categories || []) {
      const typeUrl = `${sUrl}/${cat.id}`;
      const override = SERVICE_TYPE_SEO_OVERRIDES[`${sId}/${cat.id}`];
      const typeTitle = override?.title || clampText(`${cat.title} in Gorakhpur | ${BRAND_SHORT}`, 60);
      const typeDesc =
        override?.description ||
        clampText(
          `${cat.tagline || cat.explanation || ''} Best for ${cat.idealFor || 'Gorakhpur businesses'}.`,
          155
        );
      routes.push({
        pathSlug: `services/${sId}/${cat.id}`,
        loc: typeUrl,
        changefreq: 'weekly',
        priority: '0.80',
        meta: {
          title: typeTitle,
          description: typeDesc,
          keywords: override?.keywords || `${cat.title} Gorakhpur, ${s.title} in Gorakhpur, ${BRAND_NAME}`,
          canonical: typeUrl,
          pageType: 'Service'
        },
        breadcrumbs: [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: s.title, url: sUrl },
          { name: cat.title, url: typeUrl }
        ],
        extraNodes: [
          {
            '@type': 'Service',
            '@id': `${typeUrl}#service`,
            name: `${cat.title} — ${s.title} in Gorakhpur`,
            serviceType: cat.title,
            description: typeDesc,
            url: typeUrl,
            provider: { '@id': `${SITE_URL}/#localbusiness` }
          }
        ]
      });
    }
  }

  for (const [pId, p] of Object.entries(PROJECTS_DATA)) {
    const pUrl = `${SITE_URL}/projects/${pId}`;
    const pTitle = clampText(`${p.title} Case Study | ${BRAND_SHORT}`, 60);
    const pDesc = clampText(`${p.summary || p.description || ''} Case study by ${BRAND_NAME}, Gorakhpur.`, 155);

    routes.push({
      pathSlug: `projects/${pId}`,
      loc: pUrl,
      changefreq: 'monthly',
      priority: '0.80',
      meta: {
        title: pTitle,
        description: pDesc,
        keywords: `${p.title}, ${p.category}, ${p.client}, Medion Digital Media Gorakhpur`,
        canonical: pUrl,
        pageType: 'ItemPage'
      },
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Portfolio', url: `${SITE_URL}/portfolio` },
        { name: p.title, url: pUrl }
      ],
      extraNodes: [
        {
          '@type': 'CreativeWork',
          '@id': `${pUrl}#casestudy`,
          name: p.title,
          headline: p.title,
          description: p.summary || pDesc,
          image: p.image?.startsWith('http') ? p.image : `${SITE_URL}${p.image || '/medion-logo-full.png'}`,
          url: pUrl,
          creator: { '@id': `${SITE_URL}/#localbusiness` }
        }
      ]
    });
  }

  return routes;
}

function generateSitemap(routes) {
  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
    '        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9',
    '        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">'
  ];

  for (const r of routes) {
    xmlLines.push('  <url>');
    xmlLines.push(`    <loc>${r.loc}</loc>`);
    xmlLines.push(`    <lastmod>${LASTMOD}</lastmod>`);
    xmlLines.push(`    <changefreq>${r.changefreq}</changefreq>`);
    xmlLines.push(`    <priority>${r.priority}</priority>`);
    xmlLines.push('  </url>');
  }

  xmlLines.push('</urlset>');
  const outPath = path.join(ROOT, 'public', 'sitemap.xml');
  fs.writeFileSync(outPath, xmlLines.join('\n') + '\n', 'utf8');
  console.log(`Generated public/sitemap.xml (${routes.length} canonical URLs)`);
}

function prerenderDistRoutes(routes) {
  const distIndex = path.join(ROOT, 'dist', 'index.html');
  if (!fs.existsSync(distIndex)) {
    console.log('dist/index.html not found; skipping route pre-render.');
    return;
  }

  const baseHtml = fs.readFileSync(distIndex, 'utf8');
  let count = 0;

  for (const r of routes) {
    if (!r.pathSlug) continue; // Keep root dist/index.html as homepage
    const { title, description, keywords, canonical, pageType } = r.meta;

    let html = baseHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = html.replace(
      /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="title" content="${escapeHtml(title)}" />`
    );
    html = html.replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`
    );
    html = html.replace(
      /<meta\s+name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(keywords || '')}" />`
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${escapeHtml(canonical)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeHtml(canonical)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="${escapeHtml(canonical)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeHtml(title)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`
    );

    const routeJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': pageType === 'Service' ? 'WebPage' : (pageType || 'WebPage'),
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          inLanguage: 'en-IN',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#localbusiness` }
        },
        ...r.extraNodes,
        buildBreadcrumbSchema(r.breadcrumbs)
      ]
    };

    const routeSchemaTag = `\n  <script id="medion-route-jsonld" type="application/ld+json">${JSON.stringify(routeJsonLd)}</script>\n</head>`;
    html = html.replace(/<\/head>/i, routeSchemaTag);

    const targetDir = path.join(ROOT, 'dist', ...r.pathSlug.split('/'));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
    count++;
  }

  console.log(`Pre-rendered route SEO HTML for ${count} pages in dist/`);

  // Generate dist/404.html with noindex for true HTTP 404 responses on Vercel
  let notFoundHtml = baseHtml;
  notFoundHtml = notFoundHtml.replace(/<title>[\s\S]*?<\/title>/i, '<title>Page Not Found | Medion Digital Media</title>');
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="robots" content="noindex, nofollow" />'
  );
  notFoundHtml = notFoundHtml.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    '<meta name="description" content="The requested page was not found on Medion Digital Media." />'
  );
  fs.writeFileSync(path.join(ROOT, 'dist', '404.html'), notFoundHtml, 'utf8');
  console.log('Generated dist/404.html');
}

const routes = buildRouteList();
generateSitemap(routes);

if (!process.argv.includes('--sitemap-only')) {
  prerenderDistRoutes(routes);
}
