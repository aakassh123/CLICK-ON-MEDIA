export const SITE_URL = 'https://mediondigitalmedia.com';
export const BRAND_NAME = 'Medion Digital Media Pvt. Ltd.';
export const BRAND_SHORT = 'Medion';

/**
 * Canonical mapping for service alias routes so duplicate keys point to one authoritative URL.
 */
export const SERVICE_CANONICAL_MAP = {
  'web-dev': 'web-dev',
  'software-dev': 'software-dev',
  'social-media': 'social-media',
  'digital-marketing': 'social-media',
  'seo': 'seo',
  'video-editing': 'video-editing',
  'short-reels': 'video-editing',
  'youtube-videos': 'video-editing',
  'content': 'video-editing',
  'ads': 'ads',
  'google-ads': 'ads',
  'social-ads': 'ads',
  'marketing': 'ads',
  'graphics-designing': 'graphics-designing',
  'graphics-logo': 'graphics-designing',
  'posters': 'graphics-designing',
  'branding': 'graphics-designing',
  'whatsapp-bulk': 'whatsapp-bulk',
  'crm': 'crm',
  'monetization': 'monetization',
  'monetization-service': 'monetization'
};

/**
 * Local asset WebP helper for faster Core Web Vitals (LCP / data efficiency).
 * Falls back safely to the original URL for external or SVG assets.
 */
const WEBP_ELIGIBLE_PREFIXES = [
  '/hero-hand-showcase.jpg',
  '/medion-logo-trans.png',
  '/medion-logo-full.png',
  '/services/',
  '/projects/',
  '/pr-management/'
];

export function toWebpUrl(src) {
  if (!src || typeof src !== 'string') return src;
  if (!src.startsWith('/')) return src;
  if (src.endsWith('.webp') || src.endsWith('.svg')) return src;
  const isEligible = WEBP_ELIGIBLE_PREFIXES.some((prefix) => src.startsWith(prefix));
  if (!isEligible) return src;
  if (src === '/projects/hero.png' || src === '/projects/hero_philosophy.png' || src === '/projects/logo.png') {
    return src;
  }
  return src.replace(/\.(jpe?g|png)$/i, '.webp');
}

/**
 * Safe image fallback handler (also clears sibling <picture> <source> elements so fallbacks apply cleanly).
 */
export function applyImageFallback(e, fallbackSrc = '/services/service-web-dev.jpg') {
  const img = e?.currentTarget;
  if (!img || img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  const parent = img.parentElement;
  if (parent && parent.tagName === 'PICTURE') {
    const sources = parent.querySelectorAll('source');
    sources.forEach((s) => s.remove());
  }
  img.src = fallbackSrc;
}

function clampText(text, maxLen) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim();
}

export const SEO_METADATA = {
  default: {
    title: 'Medion Digital Media | Web, Software & Marketing Gorakhpur',
    description:
      'Medion Digital Media is a leading digital solutions company in Gorakhpur, offering professional website development, custom software development, social media marketing, graphic design, video production, branding and digital marketing services. We help businesses build a strong online presence, grow their brand and reach more customers with creative and technology-driven solutions.',
    keywords:
      'Website Development Company in Gorakhpur, Digital Marketing Agency in Gorakhpur, Website Designing in Gorakhpur, Social Media Marketing Gorakhpur, Software Development Gorakhpur, Instagram Management Gorakhpur, Video Editing Services Gorakhpur, SEO Company in Gorakhpur, E-commerce Website Gorakhpur, Medion Digital Media Pvt. Ltd.',
    canonical: `${SITE_URL}/`,
    pageType: 'WebPage'
  },
  'local-seo-hub': {
    title: 'Web, Software & Digital Marketing in Gorakhpur | Medion',
    description:
      'Medion Digital Media Pvt. Ltd. in Gorakhpur serves Mohaddipur, Golghar, Taramandal, Medical Road, Basharatpur, Betiahata, Rustampur & GIDA businesses.',
    keywords:
      'Digital Marketing Agency Gorakhpur, Website Development Mohaddipur Gorakhpur, SEO Services Golghar Taramandal, Software Company Gorakhpur',
    canonical: `${SITE_URL}/`,
    pageType: 'WebPage'
  },
  services: {
    title: 'Digital Marketing, Web & Software Services Gorakhpur | Medion',
    description:
      'Explore 10 digital services in Gorakhpur: business websites, e-commerce, custom billing & hotel software, SEO, Meta & Google Ads, and reels editing.',
    keywords:
      'Web Development Services in Gorakhpur, Software Development Company in Gorakhpur, Digital Marketing Agency in Gorakhpur, Video Editing Gorakhpur',
    canonical: `${SITE_URL}/`,
    pageType: 'CollectionPage'
  },
  work: {
    title: 'Uttar Pradesh Web, Software & Reels Portfolio | Medion',
    description:
      'View verified website development, custom software, branding, and Instagram reels case studies delivered by Medion Digital Media in Gorakhpur, UP.',
    keywords:
      'Website Design Portfolio Gorakhpur, Hotel Website Development Gorakhpur, Digital Marketing Case Studies UP',
    canonical: `${SITE_URL}/portfolio`,
    pageType: 'CollectionPage'
  },
  about: {
    title: 'About Medion Digital Media Pvt. Ltd. | Gorakhpur IT Agency',
    description:
      'Based in Mohaddipur, Gorakhpur, Medion Digital Media builds fast websites, custom software, and local SEO growth systems for UP businesses.',
    keywords:
      'Medion Digital Media Pvt. Ltd., Software Company in Mohaddipur Gorakhpur, Digital Agency Uttar Pradesh',
    canonical: `${SITE_URL}/`,
    pageType: 'AboutPage'
  },
  quote: {
    title: 'Get Free Website & Digital Marketing Quote | Medion',
    description:
      'Request a free quote for website design, software development, SEO, Instagram management, or reels editing from Medion Digital Media in Gorakhpur.',
    keywords:
      'Website Designing Quote Gorakhpur, Software Development Cost Gorakhpur, Digital Marketing Consultation Gorakhpur',
    canonical: `${SITE_URL}/quote`,
    pageType: 'ContactPage'
  },
  'pr-management': {
    title: 'Political PR & Media Management Services | Medion',
    description:
      'Professional Political PR, press relations, event photography, video production, social media management, and digital communication by Medion Digital Media.',
    keywords:
      'Political PR Agency Gorakhpur, PR Management Services, Media Relations, Election Campaign Video Production, Press Conference Management, Medion Digital Media',
    canonical: `${SITE_URL}/pr-management`,
    pageType: 'Service'
  },
  portfolio: {
    title: 'Uttar Pradesh Web, Software & Reels Portfolio | Medion',
    description:
      'Explore 23+ website, custom software, branding & Instagram reel case studies by Medion Digital Media Pvt. Ltd. across Gorakhpur & Uttar Pradesh.',
    keywords:
      'Website Portfolio Gorakhpur, Hotel Website Gorakhpur, Custom Software Case Studies India, Medion Digital Media Work',
    canonical: `${SITE_URL}/portfolio`,
    pageType: 'CollectionPage'
  },
  'service/web-dev': {
    title: 'Website Development Company in Gorakhpur | Medion',
    description:
      'Trusted website development company & website designing in Gorakhpur for business websites, hotel sites & e-commerce websites by Medion Digital Media.',
    keywords:
      'Website Development Company in Gorakhpur, Website Designing in Gorakhpur, E-commerce Website Gorakhpur, Business Website Development Gorakhpur, Hotel Website Development Gorakhpur',
    canonical: `${SITE_URL}/services/web-dev`,
    pageType: 'Service'
  },
  'service/software-dev': {
    title: 'Software Development Gorakhpur | Custom Apps | Medion',
    description:
      'Custom software development Gorakhpur for billing & POS systems, hotel management software, school/clinic ERP & web apps by Medion Digital Media.',
    keywords:
      'Software Development Gorakhpur, Software Development Company in Gorakhpur, Custom Software Development Gorakhpur, Billing Software Development Gorakhpur, Hotel Management Software Gorakhpur',
    canonical: `${SITE_URL}/services/software-dev`,
    pageType: 'Service'
  },
  'service/social-media': {
    title: 'Social Media Marketing Gorakhpur | Growth | Medion',
    description:
      'Result-driven social media marketing Gorakhpur & Instagram management Gorakhpur for shops, cafes, clinics, hotels & brands by Medion Digital Media.',
    keywords:
      'Social Media Marketing Gorakhpur, Instagram Management Gorakhpur, Social Media Marketing Agency in Gorakhpur, Instagram Marketing Services Gorakhpur, Facebook Page Management Gorakhpur',
    canonical: `${SITE_URL}/services/social-media`,
    pageType: 'Service'
  },
  'service/seo': {
    title: 'SEO Company in Gorakhpur | Google Maps Rank | Medion',
    description:
      'Trusted SEO company in Gorakhpur helping shops, hotels, hospitals, schools & real estate brands rank higher on Google Search and Google Maps.',
    keywords:
      'SEO Company in Gorakhpur, SEO Services in Gorakhpur, Google My Business Optimization Gorakhpur, Local SEO Company Gorakhpur',
    canonical: `${SITE_URL}/services/seo`,
    pageType: 'Service'
  },
  'service/video-editing': {
    title: 'Video Editing Services Gorakhpur | Reels | Medion',
    description:
      'Professional video editing services Gorakhpur for Instagram Reels, promotional ad shoots, showroom reels & YouTube videos by Medion Digital Media.',
    keywords:
      'Video Editing Services Gorakhpur, Professional Video Editing Gorakhpur, Reels Editing Services Gorakhpur, Promotional Video Editing Gorakhpur',
    canonical: `${SITE_URL}/services/video-editing`,
    pageType: 'Service'
  },
  'service/ads': {
    title: 'Digital Marketing Agency in Gorakhpur | Ads | Medion',
    description:
      'Full-funnel digital marketing agency in Gorakhpur running Google Ads, Instagram & Facebook ad campaigns and WhatsApp funnels for local business leads.',
    keywords:
      'Digital Marketing Agency in Gorakhpur, Google Ads Agency Gorakhpur, Instagram Ads Gorakhpur, Facebook Ads Agency Gorakhpur',
    canonical: `${SITE_URL}/services/ads`,
    pageType: 'Service'
  },
  'service/graphics-designing': {
    title: 'Graphic Design, Logo & Poster Design Gorakhpur | Medion',
    description:
      'Custom logo design, promotional banners, festival creatives, restaurant menus & corporate branding in Gorakhpur by Medion Digital Media Pvt. Ltd.',
    keywords:
      'Graphic Design Agency Gorakhpur, Logo Design Gorakhpur, Festival Poster Design Gorakhpur, Brand Identity Design Gorakhpur',
    canonical: `${SITE_URL}/services/graphics-designing`,
    pageType: 'Service'
  },
  'service/whatsapp-bulk': {
    title: 'WhatsApp Business API & Bulk Messaging Gorakhpur | Medion',
    description:
      'Official WhatsApp Business API broadcasts, catalog messaging & automated inquiry chatbots in Gorakhpur for retail, hospitals, schools & dealers.',
    keywords:
      'WhatsApp Bulk Messaging Gorakhpur, WhatsApp Business API Gorakhpur, WhatsApp Marketing Gorakhpur',
    canonical: `${SITE_URL}/services/whatsapp-bulk`,
    pageType: 'Service'
  },
  'service/crm': {
    title: 'CRM & Sales Automation Software in Gorakhpur | Medion',
    description:
      'Centralize leads from WhatsApp, Google Ads, calls & website forms with custom CRM pipelines in Gorakhpur for real estate, clinics & sales teams.',
    keywords:
      'CRM Software in Gorakhpur, Business Management Software Gorakhpur, Lead Management CRM Gorakhpur',
    canonical: `${SITE_URL}/services/crm`,
    pageType: 'Service'
  },
  'service/monetization': {
    title: 'YouTube & Meta Creator Monetization Gorakhpur | Medion',
    description:
      'Unlock YouTube AdSense, Instagram & Facebook creator monetization and brand sponsorship funnels with Medion Digital Media Pvt. Ltd. in Gorakhpur.',
    keywords:
      'YouTube Monetization Services Gorakhpur, Creator Growth Agency Gorakhpur, Social Media Monetization India',
    canonical: `${SITE_URL}/services/monetization`,
    pageType: 'Service'
  }
};

export const SERVICE_TYPE_SEO_OVERRIDES = {
  'web-dev/business-website': {
    title: 'Business Website Development in Gorakhpur | Medion',
    description:
      'Custom corporate & small business website development in Gorakhpur for showrooms, clinics, schools & firms. Mobile-first & SEO-ready.',
    keywords: 'Business Website Development Gorakhpur, Website Designing Company in Gorakhpur, Corporate Website Gorakhpur'
  },
  'web-dev/ecommerce-store': {
    title: 'E-commerce Website Gorakhpur | Online Store Design',
    description:
      'E-commerce website Gorakhpur & online store development with UPI checkout, Razorpay, GST billing & product catalog by Medion Digital Media Pvt. Ltd.',
    keywords: 'E-commerce Website Gorakhpur, E-commerce Website Development Gorakhpur, Online Store Designer Gorakhpur'
  },
  'web-dev/hotel-website': {
    title: 'Hotel & Restaurant Website Design in Gorakhpur | Medion',
    description:
      'Direct room & banquet booking websites for hotels, resorts, restaurants & cafes in Gorakhpur to reduce OTA fees and grow direct reservations.',
    keywords: 'Hotel Website Development Gorakhpur, Restaurant Website Design Gorakhpur, Banquet Booking Website'
  },
  'web-dev/clinic-healthcare': {
    title: 'Hospital & Clinic Website Design in Gorakhpur | Medion',
    description:
      'Medical & hospital website development in Gorakhpur with doctor profiles, OPD appointment booking & WhatsApp patient support.',
    keywords: 'Hospital Website Design Gorakhpur, Clinic Website Development Medical Road Gorakhpur, Healthcare Web Design'
  },
  'web-dev/portfolio-website': {
    title: 'Professional Portfolio Website Designer Gorakhpur | Medion',
    description:
      'Clean portfolio websites in Gorakhpur for architects, doctors, creators, consultants & real estate brands looking to build authority.',
    keywords: 'Professional Website Designer Gorakhpur, Portfolio Website Development Gorakhpur'
  },
  'web-dev/landing-page': {
    title: 'High-Converting Landing Page Design Gorakhpur | Medion',
    description:
      'Fast conversion-focused landing pages for Google Ads, Meta campaigns, schools, real estate & product launches in Gorakhpur.',
    keywords: 'Landing Page Designer Gorakhpur, Lead Generation Website Gorakhpur'
  },
  'software-dev/erp-inventory': {
    title: 'Billing, Inventory & Hotel Software Gorakhpur | Medion',
    description:
      'Custom billing software, GST POS, school ERP & hotel management software engineered in Gorakhpur for local shops, distributors & hotels.',
    keywords:
      'Billing Software Development Gorakhpur, Hotel Management Software Gorakhpur, Business Management Software Gorakhpur, School ERP Gorakhpur'
  },
  'software-dev/cloud-webapp': {
    title: 'Custom Web App & Business Software Gorakhpur | Medion',
    description:
      'Tailor-made cloud web portals & business management software built in Gorakhpur for healthcare clinics, logistics & enterprises.',
    keywords: 'Custom Software Development Gorakhpur, Business Management Software Gorakhpur, Cloud SaaS Gorakhpur'
  },
  'software-dev/android-app': {
    title: 'Android App Development Company in Gorakhpur | Medion',
    description:
      'Native & cross-platform Android apps built in Gorakhpur for retail ordering, school communication, healthcare & delivery businesses.',
    keywords: 'Android App Development Gorakhpur, Mobile App Company Gorakhpur'
  },
  'software-dev/ios-app': {
    title: 'iOS App Development Services in Gorakhpur | Medion',
    description:
      'Sleek iOS mobile applications engineered in Gorakhpur for hospitality, e-commerce, edtech & growing regional startups.',
    keywords: 'iOS App Development Gorakhpur, Mobile App Development Company Gorakhpur'
  },
  'social-media/instagram-branding': {
    title: 'Instagram Management Gorakhpur | Growth | Medion',
    description:
      'Complete Instagram management Gorakhpur with reels strategy, daily grid creatives & local audience growth for shops, hotels, clinics & restaurants.',
    keywords: 'Instagram Management Gorakhpur, Instagram Page Management Gorakhpur, Instagram Marketing Services Gorakhpur, Social Media Marketing Gorakhpur'
  },
  'social-media/facebook-business': {
    title: 'Facebook Page Management in Gorakhpur | Medion',
    description:
      'Grow local reach in Gorakhpur & Eastern UP with strategic Facebook page management, festive creatives & targeted inquiry posts.',
    keywords: 'Facebook Page Management Gorakhpur, Social Media Marketing Agency in Gorakhpur'
  },
  'video-editing/viral-instagram-reels': {
    title: 'Reels Editing Services in Gorakhpur | Medion',
    description:
      'Professional 9:16 Instagram Reels shoot & editing in Gorakhpur with crisp pacing, captions, color grading & local brand hooks.',
    keywords: 'Reels Editing Services Gorakhpur, Professional Video Editing Gorakhpur, Instagram Reels Agency Gorakhpur'
  },
  'video-editing/corporate-commercial-videos': {
    title: 'Promotional & Business Ad Video Editing Gorakhpur | Medion',
    description:
      'Promotional videos & business advertisement video editing in Gorakhpur for showrooms, real estate projects, schools, hospitals & hotels.',
    keywords: 'Promotional Video Editing Gorakhpur, Business Advertisement Video Editing Gorakhpur, Commercial Video Shoot Gorakhpur'
  }
};

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  };
}

function updateDynamicJsonLd(routeMeta, extraNodes = [], breadcrumbs = []) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('medion-route-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'medion-route-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const pageUrl = routeMeta.canonical || `${SITE_URL}/`;
  const graph = [
    {
      '@type': routeMeta.pageType === 'Service' ? 'WebPage' : (routeMeta.pageType || 'WebPage'),
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: routeMeta.title,
      description: routeMeta.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#localbusiness` }
    },
    ...extraNodes
  ];

  if (breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbSchema(breadcrumbs));
  }

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph
  });
}

export function trackPageView(path, title) {
  if (typeof window === 'undefined') return;
  try {
    const gaId = import.meta?.env?.VITE_GA_MEASUREMENT_ID;
    if (typeof window.gtag === 'function' && gaId) {
      window.gtag('config', gaId, { page_path: path, page_title: title });
    } else if (Array.isArray(window.dataLayer) && gaId) {
      window.dataLayer.push({ event: 'page_view', page_path: path, page_title: title });
    }
  } catch (_) {}
}

export async function applyRouteSEO(routeKey) {
  const normalizedKey = (routeKey || '').replace(/^#/, '');
  let meta = SEO_METADATA[normalizedKey] || SEO_METADATA[routeKey];
  let extraSchemaNodes = [];
  let breadcrumbs = [{ name: 'Home', url: `${SITE_URL}/` }];

  if (!meta && normalizedKey && normalizedKey.startsWith('service/')) {
    const rawId = normalizedKey.replace('service/', '');
    const canonicalId = SERVICE_CANONICAL_MAP[rawId] || rawId;
    meta = SEO_METADATA[`service/${canonicalId}`];

    try {
      const { SERVICES_CATALOG } = await import('../data/servicesCatalog');
      const s = SERVICES_CATALOG[canonicalId] || SERVICES_CATALOG[rawId];
      if (!meta && s) {
        meta = {
          title: clampText(`${s.title} in Gorakhpur | ${BRAND_SHORT}`, 60),
          description: clampText(`${s.tagline || s.description || ''} Delivered in Gorakhpur by ${BRAND_NAME}.`, 155),
          keywords: `${s.title} in Gorakhpur, ${BRAND_NAME}, Uttar Pradesh`,
          canonical: `${SITE_URL}/services/${canonicalId}`,
          pageType: 'Service'
        };
      }
      if (s) {
        breadcrumbs = [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Services', url: `${SITE_URL}/#services` },
          { name: s.title, url: `${SITE_URL}/services/${canonicalId}` }
        ];
        extraSchemaNodes.push({
          '@type': 'Service',
          '@id': `${SITE_URL}/services/${canonicalId}#service`,
          name: `${s.title} in Gorakhpur`,
          serviceType: s.title,
          description: meta.description,
          url: `${SITE_URL}/services/${canonicalId}`,
          provider: { '@id': `${SITE_URL}/#localbusiness` },
          areaServed: [
            { '@type': 'City', name: 'Gorakhpur' },
            { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' }
          ]
        });
      }
    } catch (_) {}
  }

  if (!meta && normalizedKey && normalizedKey.startsWith('type/')) {
    const raw = normalizedKey.replace('type/', '');
    const [rawSId, tId] = raw.split('/');
    const canonicalSId = SERVICE_CANONICAL_MAP[rawSId] || rawSId;
    const override = SERVICE_TYPE_SEO_OVERRIDES[`${canonicalSId}/${tId}`];

    try {
      const { SERVICES_CATALOG } = await import('../data/servicesCatalog');
      const s = SERVICES_CATALOG[canonicalSId] || SERVICES_CATALOG[rawSId];
      const t = s?.categories?.find((c) => c.id === tId);
      if (t && s) {
        const canonicalUrl = `${SITE_URL}/services/${canonicalSId}/${tId}`;
        meta = {
          title: override?.title || clampText(`${t.title} in Gorakhpur | ${BRAND_SHORT}`, 60),
          description:
            override?.description ||
            clampText(`${t.tagline || t.explanation || ''} Best for ${t.idealFor || 'Gorakhpur businesses'}.`, 155),
          keywords:
            override?.keywords ||
            `${t.title} Gorakhpur, ${s.title} in Gorakhpur, ${BRAND_NAME}`,
          canonical: canonicalUrl,
          pageType: 'Service'
        };
        breadcrumbs = [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: s.title, url: `${SITE_URL}/services/${canonicalSId}` },
          { name: t.title, url: canonicalUrl }
        ];
        extraSchemaNodes.push({
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: `${t.title} — ${s.title} in Gorakhpur`,
          serviceType: t.title,
          description: meta.description,
          url: canonicalUrl,
          provider: { '@id': `${SITE_URL}/#localbusiness` },
          areaServed: [
            { '@type': 'City', name: 'Gorakhpur' },
            { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' }
          ]
        });
      }
    } catch (_) {}
  }

  if (!meta && normalizedKey && normalizedKey.startsWith('project/')) {
    const pId = normalizedKey.replace('project/', '');
    try {
      const { PROJECTS_DATA } = await import('../data/projectsData');
      const p = PROJECTS_DATA[pId];
      if (p) {
        const canonicalUrl = `${SITE_URL}/projects/${pId}`;
        meta = {
          title: clampText(`${p.title} Case Study | ${BRAND_SHORT}`, 60),
          description: clampText(`${p.summary || p.description || ''} Case study by ${BRAND_NAME}, Gorakhpur.`, 155),
          keywords: `${p.title}, ${p.category}, ${p.client}, Medion Digital Media Gorakhpur`,
          canonical: canonicalUrl,
          pageType: 'ItemPage'
        };
        breadcrumbs = [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Portfolio', url: `${SITE_URL}/portfolio` },
          { name: p.title, url: canonicalUrl }
        ];
        extraSchemaNodes.push({
          '@type': 'CreativeWork',
          '@id': `${canonicalUrl}#casestudy`,
          name: p.title,
          headline: p.title,
          description: p.summary || meta.description,
          image: p.image?.startsWith('http') ? p.image : `${SITE_URL}${p.image || '/medion-logo-full.png'}`,
          url: canonicalUrl,
          creator: { '@id': `${SITE_URL}/#localbusiness` }
        });
      }
    } catch (_) {}
  }

  if (!meta) {
    meta = SEO_METADATA.default;
  }

  if (normalizedKey === 'portfolio') {
    breadcrumbs = [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Portfolio', url: `${SITE_URL}/portfolio` }
    ];
  } else if (normalizedKey === 'quote') {
    breadcrumbs = [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Get Free Quote', url: `${SITE_URL}/quote` }
    ];
  } else if (normalizedKey === 'pr-management') {
    breadcrumbs = [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'PR Management', url: `${SITE_URL}/pr-management` }
    ];
    extraSchemaNodes.push({
      '@type': 'Service',
      '@id': `${SITE_URL}/pr-management#service`,
      name: 'Political PR & Media Management Services',
      serviceType: 'Public Relations and Media Management',
      description: meta.description,
      url: `${SITE_URL}/pr-management`,
      provider: { '@id': `${SITE_URL}/#localbusiness` }
    });
  }

  if (typeof document !== 'undefined') {
    document.title = meta.title;

    const setMetaByAttr = (attrName, attrVal, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMetaByAttr('name', 'title', meta.title);
    setMetaByAttr('name', 'description', meta.description);
    setMetaByAttr('name', 'keywords', meta.keywords || SEO_METADATA.default.keywords);

    setMetaByAttr('property', 'og:title', meta.title);
    setMetaByAttr('property', 'og:description', meta.description);
    setMetaByAttr('property', 'og:url', meta.canonical);

    setMetaByAttr('name', 'twitter:title', meta.title);
    setMetaByAttr('name', 'twitter:description', meta.description);
    setMetaByAttr('name', 'twitter:url', meta.canonical);
    setMetaByAttr('property', 'twitter:title', meta.title);
    setMetaByAttr('property', 'twitter:description', meta.description);
    setMetaByAttr('property', 'twitter:url', meta.canonical);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', meta.canonical);

    updateDynamicJsonLd(meta, extraSchemaNodes, breadcrumbs);
  }

  trackPageView(window.location.pathname || '/', meta.title);
}
