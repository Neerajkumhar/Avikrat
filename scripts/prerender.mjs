/**
 * Build-time prerendering (no extra dependencies).
 *
 * `vite build` produces the client bundle + dist/index.html template.
 * `vite build --ssr src/entry-server.tsx --outDir dist-server` produces
 * a Node bundle that can render each route to a string. This script
 * renders every indexable route, injects the markup into #root, bakes
 * the route's title/meta/canonical/OG/Twitter/JSON-LD into <head>
 * (captured from the page's useSeo call during server rendering), and
 * writes dist/<route>.html. With cleanUrls in vercel.json, Vercel
 * serves those at the exact canonical URLs (no trailing slash);
 * the client bundle then hydrates them (see src/main.tsx).
 *
 * Unknown URLs fall through to dist/404.html, which Vercel serves with
 * a real 404 status.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverBundle = join(root, 'dist-server', 'entry-server.js')

// Keep in sync with src/routes/index.tsx and public/sitemap.xml.
// '/product' is a redirect alias (vercel.json), not prerendered.
const ROUTES = [
  '/',
  '/technology',
  '/models',
  '/models/qwen3-1.7b',
  '/products',
  '/benchmarks',
  '/research',
  '/solutions',
  '/customdeployments',
  '/company',
  '/interns',
  '/resources',
  '/contact',
  '/privacy',
  '/terms',
]

const SITE_URL = 'https://avikrat.com'
const OG_IMAGE = `${SITE_URL}/img/11-og-image.png`

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function applySeo(template, seo, route) {
  if (!seo) throw new Error(`No useSeo data captured for route ${route}`)
  const fullTitle = seo.title.includes('AVIKRAT') ? seo.title : `${seo.title} - AVIKRAT`
  const url = `${SITE_URL}${seo.path}`
  const description = escapeHtml(seo.description)
  const title = escapeHtml(fullTitle)

  let html = template
  const replace = (pattern, replacement, label) => {
    if (!pattern.test(html)) throw new Error(`Template missing ${label} for ${route}`)
    html = html.replace(pattern, replacement)
  }

  replace(/<title>.*?<\/title>/s, `<title>${title}</title>`, 'title')
  replace(
    /<meta\s+name="description"[^>]*>/s,
    `<meta name="description" content="${description}" />`,
    'meta description',
  )
  replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />`,
    'canonical',
  )
  replace(
    /<meta name="robots"[^>]*>/,
    `<meta name="robots" content="${escapeHtml(seo.robots ?? 'index, follow')}" />`,
    'robots',
  )
  replace(
    /<meta property="og:type"[^>]*>/,
    `<meta property="og:type" content="${seo.ogType ?? 'website'}" />`,
    'og:type',
  )
  replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${title}" />`,
    'og:title',
  )
  replace(
    /<meta\s+property="og:description"[^>]*>/s,
    `<meta property="og:description" content="${description}" />`,
    'og:description',
  )
  replace(
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${url}" />`,
    'og:url',
  )
  replace(
    /<meta property="og:image"[^>]*>/,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    'og:image',
  )
  replace(
    /<meta name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${title}" />`,
    'twitter:title',
  )
  replace(
    /<meta name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${description}" />`,
    'twitter:description',
  )
  replace(
    /<meta name="twitter:image"[^>]*>/,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    'twitter:image',
  )

  if (seo.jsonLd) {
    const json = JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c')
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" data-seo-jsonld>${json}</script>\n  </head>`,
    )
  }
  return html
}

const { render } = await import(serverBundle)
const template = await readFile(join(dist, 'index.html'), 'utf8')

if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html does not contain an empty #root to inject into')
}

for (const route of ROUTES) {
  const { html: appHtml, seo } = render(route)
  if (!appHtml || appHtml.length < 500) {
    throw new Error(`Prerendered HTML suspiciously small for ${route}`)
  }
  const page = applySeo(template, seo, route).replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  )
  const outFile =
    route === '/' ? join(dist, 'index.html') : join(dist, `${route.slice(1)}.html`)
  await mkdir(dirname(outFile), { recursive: true })
  await writeFile(outFile, page)
  console.log(`prerendered ${route} -> ${outFile.replace(`${root}/`, '')} (${page.length} bytes)`)
}

// Real 404 page: Vercel serves dist/404.html with a 404 status for
// unmatched paths once the SPA catch-all rewrite is removed.
{
  const { html: appHtml, seo } = render('/404-not-found')
  const page = applySeo(template, seo, '/404').replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  )
  await writeFile(join(dist, '404.html'), page)
  console.log(`prerendered 404 -> dist/404.html (${page.length} bytes)`)
}

// The SSR bundle is a build artifact, not something to deploy.
await rm(join(root, 'dist-server'), { recursive: true, force: true })
console.log(`Prerender complete: ${ROUTES.length} routes + 404`)
