import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');
const seoConfigPath = path.join(rootDir, 'src', 'data', 'seoRoutes.json');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteJsonLd(route, baseUrl, canonicalUrl, imageUrl) {
  const graph = [];

  if (Array.isArray(route.breadcrumbs) && route.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${baseUrl}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    });
  }

  if (route.schemaType === 'Service') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: route.serviceType || route.title,
      serviceType: route.serviceType || route.title,
      description: route.description,
      url: canonicalUrl,
      image: imageUrl,
      areaServed: ['United States', 'Europe'],
      provider: {
        '@id': `${baseUrl}/#organization`,
      },
    });
  } else {
    graph.push({
      '@type': route.schemaType || 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: imageUrl,
      },
      isPartOf: {
        '@id': `${baseUrl}/#website`,
      },
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

function applyHeadMeta(baseHtml, { title, description, canonicalUrl, ogType, imageUrl, imageCaption, robots, jsonLd }) {
  let html = baseHtml;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCaption = escapeHtml(imageCaption || title);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapeHtml(robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(ogType || 'website')}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${imageUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image:alt" content="${safeCaption}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${imageUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image:alt" content="${safeCaption}" />`
  );

  if (jsonLd) {
    html = html.replace(
      '</head>',
      `    <script id="route-structured-data" type="application/ld+json">${jsonLd}</script>\n  </head>`
    );
  }

  return html;
}

export async function prerenderSeoRoutes() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing ${indexHtmlPath}. Run vite build first.`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle ${ssrEntryPath}. Run vite build --ssr first.`);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const seoConfig = JSON.parse(fs.readFileSync(seoConfigPath, 'utf-8'));
  const baseUrl = seoConfig.baseUrl || 'https://syntellum.si';
  const defaultImage =
    seoConfig.defaultImage || '/assets/images/backgrounds/8_abstract-systems-architecture_6b645614.jpg';

  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  let count = 0;

  for (const route of seoConfig.routes) {
    const isHome = route.path === '/';
    const cleanPath = route.path.replace(/^\/+|\/+$/g, '');
    const canonicalUrl = isHome ? `${baseUrl}/` : `${baseUrl}/${cleanPath}`;
    const imageUrl = `${baseUrl}${route.image || defaultImage}`;
    const jsonLd = buildRouteJsonLd(route, baseUrl, canonicalUrl, imageUrl);
    const appHtml = render(route.path);

    let routeHtml = applyHeadMeta(baseHtml, {
      title: route.title,
      description: route.description,
      canonicalUrl,
      ogType: route.ogType,
      imageUrl,
      imageCaption: route.imageCaption,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      jsonLd,
    });

    routeHtml = routeHtml.replace('<!--ssr-outlet-->', appHtml);

    const outPath = isHome
      ? path.join(distDir, 'index.html')
      : path.join(distDir, `${cleanPath}.html`);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, routeHtml, 'utf-8');
    count++;
  }

  // Genuine pre-rendered 404.html served with real HTTP 404 by Apache ErrorDocument
  const notFoundAppHtml = render('/404');
  let notFoundHtml = applyHeadMeta(baseHtml, {
    title: 'Page Not Found | Syntellum Systems',
    description: 'The requested page could not be found. Explore Syntellum Systems AI Consultancy and AI Engineering.',
    canonicalUrl: `${baseUrl}/404`,
    ogType: 'website',
    imageUrl: `${baseUrl}${defaultImage}`,
    imageCaption: 'Syntellum Systems',
    robots: 'noindex, nofollow',
    jsonLd: null,
  });
  notFoundHtml = notFoundHtml.replace('<!--ssr-outlet-->', notFoundAppHtml);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  count++;

  console.log(`[prerender] Generated ${count} genuinely pre-rendered HTML routes (including index.html & 404.html) in dist/`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  prerenderSeoRoutes().catch((err) => {
    console.error('[prerender] Failed:', err);
    process.exit(1);
  });
}
