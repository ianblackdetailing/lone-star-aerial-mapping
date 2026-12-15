/**
 * Post-build quality gate. Runs automatically after `astro build` (npm run build)
 * and exits non-zero on any error, which fails the build.
 *
 * Checks: unique titles/descriptions + length limits, one H1, canonical, OG/Twitter,
 * breadcrumbs, internal links/anchors, image attributes, JSON-LD lint, banned words,
 * surveying-flag gating + footer disclaimer, word counts, city-page uniqueness,
 * internal linking rules, sitemap/robots, noindex on /thank-you/, JS budget,
 * and brand colour contrast.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, process.env.DIST_DIR || 'dist');
const siteTs = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
const SITE_URL = siteTs.match(/url:\s*'([^']+)'/)[1].replace(/\/$/, '');
const SURVEY = /surveyingEnabled:\s*true/.test(siteTs);

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

// ------------------------------------------------------------------ collect pages
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const files = walk(dist);
const urlOf = (f) => {
  const rel = path.relative(dist, f).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  return '/' + rel.replace(/index\.html$/, '');
};
const pages = files.map((f) => {
  const html = fs.readFileSync(f, 'utf8');
  return { file: f, url: urlOf(f), html, doc: parse(html, { comment: false }) };
});
const byUrl = new Map(pages.map((p) => [p.url, p]));

const text = (node) => (node ? node.structuredText.replace(/\s+/g, ' ').trim() : '');
const words = (s) => (s.match(/[A-Za-z0-9’'/.-]+/g) || []).filter((w) => /[A-Za-z0-9]/.test(w));

// ------------------------------------------------------------------ per-page checks
const titles = new Map();
const descs = new Map();

for (const p of pages) {
  const { doc, url } = p;
  const is404 = url === '/404';
  const title = doc.querySelectorAll('head > title');
  if (title.length !== 1) err(url, `expected 1 <title>, found ${title.length}`);
  const t = title[0]?.text.trim() ?? '';
  if (t.length > 60) err(url, `title is ${t.length} chars (> 60): "${t}"`);
  if (!t) err(url, 'empty title');
  titles.set(t, [...(titles.get(t) || []), url]);

  const d = doc.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  if (!d) err(url, 'missing meta description');
  if (d.length > 155) err(url, `meta description is ${d.length} chars (> 155)`);
  descs.set(d, [...(descs.get(d) || []), url]);

  if (doc.querySelector('html')?.getAttribute('lang') !== 'en') err(url, 'html lang must be "en"');

  const h1s = doc.querySelectorAll('h1');
  if (h1s.length !== 1) err(url, `expected exactly one <h1>, found ${h1s.length}`);

  // heading order: no skipped levels inside <main>
  let last = 1;
  for (const h of doc.querySelectorAll('main h1, main h2, main h3, main h4, main h5, main h6')) {
    const lvl = Number(h.tagName[1]);
    if (lvl > last + 1) warn(url, `heading jumps from h${last} to h${lvl}: "${text(h).slice(0, 50)}"`);
    last = lvl;
  }

  const canon = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (!canon) err(url, 'missing canonical');
  else if (!is404 && canon !== SITE_URL + url) err(url, `canonical ${canon} does not match ${SITE_URL + url}`);

  for (const prop of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
    if (!doc.querySelector(`meta[property="${prop}"]`)) err(url, `missing ${prop}`);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:image']) {
    if (!doc.querySelector(`meta[name="${name}"]`)) err(url, `missing ${name}`);
  }
  const ogImg = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') || '';
  if (ogImg.startsWith(SITE_URL) && !fs.existsSync(path.join(dist, ogImg.slice(SITE_URL.length)))) err(url, `og:image file missing: ${ogImg}`);

  // breadcrumbs on inner pages
  const needsCrumbs = !['/', '/404', '/thank-you/'].includes(url);
  if (needsCrumbs && !doc.querySelector('nav[aria-label="Breadcrumb"]')) err(url, 'missing breadcrumb nav');

  // skip link + landmarks
  if (!doc.querySelector('a[href="#main"]') || !doc.querySelector('main#main')) err(url, 'missing skip link or <main id="main">');

  // images
  for (const img of doc.querySelectorAll('img')) {
    const src = img.getAttribute('src');
    if (img.getAttribute('alt') === undefined) err(url, `<img> without alt: ${src}`);
    if (!img.getAttribute('width') || !img.getAttribute('height')) err(url, `<img> without width/height: ${src}`);
    const eager = img.getAttribute('fetchpriority') === 'high' || img.getAttribute('loading') === 'eager';
    const inHeader = img.closest('header');
    if (!eager && !inHeader && img.getAttribute('loading') !== 'lazy') warn(url, `<img> not lazy-loaded: ${src}`);
  }
  // inline SVGs that are not labelled should be hidden from AT
  for (const svg of doc.querySelectorAll('svg')) {
    const labelled = svg.getAttribute('aria-label') || svg.getAttribute('aria-labelledby') || svg.getAttribute('role') === 'img';
    if (!labelled && svg.getAttribute('aria-hidden') !== 'true') err(url, 'decorative <svg> without aria-hidden="true"');
  }

  // form labels
  for (const field of doc.querySelectorAll('input, select, textarea')) {
    const type = field.getAttribute('type');
    if (type === 'hidden' || type === 'submit') continue;
    const id = field.getAttribute('id');
    const wrapped = field.closest('label');
    if (!wrapped && !(id && doc.querySelector(`label[for="${id}"]`))) err(url, `form field without label: ${field.getAttribute('name')}`);
  }

  // banned words
  const bodyText = text(doc.querySelector('body'));
  const rules = [
    [/\bAreal\b/, 'misspelling "Areal" (must be "Aerial")'],
    [/survey[- ]grade/i, 'loose phrase "survey-grade"'],
    [/\b(revolutioni[sz]e|cutting-edge|unlock)\b/i, 'buzzword'],
    [/aggregateRating|"Review"/, 'review markup'],
  ];
  for (const [re, label] of rules) if (re.test(bodyText) || (label === 'review markup' && re.test(p.html))) err(url, label);

  // legal gating
  const footer = doc.querySelector('footer');
  if (SURVEY) {
    if (!footer?.querySelector('[data-legal="firm-statement"]')) err(url, 'surveying enabled but firm statement missing from footer');
  } else {
    if (!footer?.querySelector('[data-legal="mapping-only"]')) err(url, 'mapping-only disclaimer missing from footer');
    if (/drone-topographic-survey/.test(p.html)) err(url, 'links to the topo survey page while surveyingEnabled is false');
    if (/Mapping &amp; Surveying|Mapping & Surveying/.test(p.html)) err(url, 'survey headline shown while surveyingEnabled is false');
  }

  // internal links + anchors
  for (const a of doc.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) {
      if (href.length > 1 && !doc.querySelector(`[id="${href.slice(1)}"]`)) err(url, `broken in-page anchor ${href}`);
      continue;
    }
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const [pathname] = href.split(/[?#]/);
    const candidates = [path.join(dist, pathname), path.join(dist, pathname, 'index.html')];
    if (!candidates.some((c) => fs.existsSync(c) && (fs.statSync(c).isFile() || fs.existsSync(path.join(c, 'index.html')))))
      err(url, `broken internal link ${href}`);
    else if (pathname !== '/' && !pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) err(url, `link without trailing slash ${href}`);
  }

  // JSON-LD
  const blocks = doc.querySelectorAll('script[type="application/ld+json"]');
  if (blocks.length === 0) err(url, 'no JSON-LD');
  for (const b of blocks) {
    let data;
    try {
      data = JSON.parse(b.text);
    } catch (e) {
      err(url, `invalid JSON-LD: ${e.message}`);
      continue;
    }
    lintJsonLd(url, data);
  }

  // JS budget (gzipped): external module scripts + inline scripts
  let js = 0;
  for (const s of doc.querySelectorAll('script')) {
    const type = s.getAttribute('type');
    if (type === 'application/ld+json') continue;
    const src = s.getAttribute('src');
    if (src?.startsWith('/')) js += zlib.gzipSync(fs.readFileSync(path.join(dist, src))).length;
    else if (!src) js += zlib.gzipSync(Buffer.from(s.text)).length;
  }
  p.jsGzip = js;
  if (js > 50 * 1024) err(url, `JS is ${(js / 1024).toFixed(1)} KB gzipped (> 50 KB)`);
}

for (const [t, urls] of titles) if (urls.length > 1) err(urls.join(', '), `duplicate title "${t}"`);
for (const [d, urls] of descs) if (urls.length > 1) err(urls.join(', '), `duplicate meta description "${d.slice(0, 60)}…"`);

// ------------------------------------------------------------------ JSON-LD lint
function lintJsonLd(url, data) {
  if (data['@context'] !== 'https://schema.org') err(url, 'JSON-LD @context must be https://schema.org');
  const nodes = data['@graph'] ?? [data];
  const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean));
  const walkVals = (v, fn, keyPath = '') => {
    if (Array.isArray(v)) v.forEach((x, i) => walkVals(x, fn, `${keyPath}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walkVals(x, fn, `${keyPath}.${k}`), fn(k, x, v);
    else fn(null, v);
  };
  walkVals(data, (k, v, parent) => {
    if (typeof v === 'string' && /\[[^\]]*\]/.test(v)) err(url, `JSON-LD contains a placeholder: "${v.slice(0, 60)}"`);
    if (k === '@type' && (v === 'Review' || v === 'AggregateRating')) err(url, 'JSON-LD contains Review/AggregateRating');
    if (parent && k === '@id' && Object.keys(parent).length === 1 && !ids.has(v)) err(url, `JSON-LD reference to unknown @id ${v}`);
  });
  for (const n of nodes) {
    const types = [].concat(n['@type'] || []);
    if (!types.length) err(url, 'JSON-LD node without @type');
    if (types.includes('ProfessionalService')) {
      for (const k of ['name', 'url', 'logo', 'areaServed']) if (!n[k]) err(url, `business missing ${k}`);
      if (n.address) warn(url, 'business has an address — fine only if the owner added one deliberately');
    }
    if (types.includes('Service')) for (const k of ['serviceType', 'provider', 'areaServed', 'name']) if (!n[k]) err(url, `Service missing ${k}`);
    if (types.includes('FAQPage') && !(n.mainEntity?.length > 0)) err(url, 'FAQPage without questions');
    if (types.includes('BreadcrumbList')) {
      n.itemListElement.forEach((li, i) => {
        if (li.position !== i + 1) err(url, 'BreadcrumbList positions not sequential');
        if (!li.item?.startsWith(SITE_URL)) err(url, 'BreadcrumbList item is not an absolute site URL');
      });
      if (n.itemListElement.at(-1)?.item !== SITE_URL + url) err(url, 'last breadcrumb is not this page');
    }
    if (types.includes('BlogPosting')) for (const k of ['headline', 'author', 'datePublished', 'image']) if (!n[k]) err(url, `BlogPosting missing ${k}`);
  }
}

// ------------------------------------------------------------------ content rules
const mainWords = (p, sel = 'main article') => words(text(p.doc.querySelector(sel) || p.doc.querySelector('main'))).length;
const report = [];
for (const p of pages) {
  if (/^\/services\/[^/]+\/$/.test(p.url)) {
    const n = mainWords(p);
    report.push([p.url, n]);
    if (n < 800) err(p.url, `service page has ${n} words (< 800)`);
    const links = p.doc.querySelectorAll('a').map((a) => a.getAttribute('href'));
    const svc = new Set(links.filter((h) => /^\/services\/[^/]+\/$/.test(h) && h !== p.url));
    const city = new Set(links.filter((h) => /^\/drone-mapping\/[^/]+\/$/.test(h)));
    if (svc.size < 2) err(p.url, `links to ${svc.size} other services (< 2)`);
    if (city.size < 3) err(p.url, `links to ${city.size} city pages (< 3)`);
    if (!links.includes('/contact/')) err(p.url, 'does not link to /contact/');
    if (/stockpile|progress/.test(p.url) && !p.doc.querySelector('main blockquote')) err(p.url, 'missing mapping-only note');
  }
  if (/^\/industries\/[^/]+\/$/.test(p.url)) {
    const n = mainWords(p);
    report.push([p.url, n]);
    if (n < 500) err(p.url, `industry page has ${n} words (< 500)`);
  }
  if (/^\/blog\/[^/]+\/$/.test(p.url)) {
    const n = words(text(p.doc.querySelector('main .prose-lsa'))).length;
    report.push([p.url, n]);
    if (n < 1000 || n > 1600) err(p.url, `blog post has ${n} words (target 1,000–1,500)`);
  }
}

// city pages: length, linking, uniqueness (5-word shingles not shared with any other city page)
const cityPages = pages.filter((p) => /^\/drone-mapping\/[^/]+\/$/.test(p.url));
const serviceUrls = pages.filter((p) => /^\/services\/[^/]+\/$/.test(p.url)).map((p) => p.url);
const shingles = (s) => {
  const w = words(s.toLowerCase());
  const out = new Set();
  for (let i = 0; i + 5 <= w.length; i++) out.add(w.slice(i, i + 5).join(' '));
  return out;
};
const citySh = new Map(cityPages.map((p) => [p.url, shingles(text(p.doc.querySelector('main article')))]));
for (const p of cityPages) {
  const n = mainWords(p);
  const mine = citySh.get(p.url);
  let unique = 0;
  for (const s of mine) if (![...citySh].some(([u, other]) => u !== p.url && other.has(s))) unique++;
  const pct = Math.round((unique / mine.size) * 100);
  report.push([p.url, n, `${pct}% unique`]);
  if (n < 500) err(p.url, `city page has ${n} words (< 500)`);
  if (pct < 40) err(p.url, `city page is only ${pct}% unique (< 40%)`);
  const links = new Set(p.doc.querySelectorAll('a').map((a) => a.getAttribute('href')));
  for (const s of serviceUrls) if (!links.has(s)) err(p.url, `does not link to ${s}`);
  const nb = [...links].filter((h) => /^\/drone-mapping\/[^/]+\/$/.test(h) && h !== p.url);
  if (nb.length < 2) err(p.url, `links to ${nb.length} neighboring cities (< 2)`);
}

// ------------------------------------------------------------------ survey gating at page level
const topo = byUrl.has('/services/drone-topographic-survey/');
if (SURVEY && !topo) err('/services/', 'surveyingEnabled is true but the topo survey page was not built');
if (!SURVEY && topo) err('/services/', 'surveyingEnabled is false but the topo survey page was built');

// ------------------------------------------------------------------ noindex / sitemap / robots
const ty = byUrl.get('/thank-you/');
if (!ty || !/noindex/.test(ty.doc.querySelector('meta[name="robots"]')?.getAttribute('content') || '')) err('/thank-you/', 'must be noindex');
const smFiles = fs.readdirSync(dist).filter((f) => /^sitemap-\d+\.xml$/.test(f));
const sm = smFiles.map((f) => fs.readFileSync(path.join(dist, f), 'utf8')).join('');
if (!smFiles.length || !fs.existsSync(path.join(dist, 'sitemap-index.xml'))) err('sitemap', 'sitemap files missing');
if (/thank-you/.test(sm)) err('sitemap', '/thank-you/ must not be in the sitemap');
if (/404/.test(sm)) err('sitemap', '404 must not be in the sitemap');
for (const p of pages) {
  const indexable = !/noindex/.test(p.doc.querySelector('meta[name="robots"]')?.getAttribute('content') || '');
  if (indexable && !sm.includes(`<loc>${SITE_URL}${p.url}</loc>`)) err(p.url, 'indexable page missing from sitemap');
}
const robots = fs.existsSync(path.join(dist, 'robots.txt')) ? fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8') : '';
if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap-index.xml`)) err('robots.txt', 'must reference the sitemap');
for (const f of ['favicon-32.png', 'favicon-48.png', 'logo-mark.png', 'logo-mark-white.png', 'logo-white.png', 'apple-touch-icon.png', 'manifest.webmanifest', 'logo.png'])
  if (!fs.existsSync(path.join(dist, f))) err('assets', `${f} missing`);

// ------------------------------------------------------------------ brand contrast (WCAG AA 4.5:1)
const lum = (hex) => {
  const c = hex.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const pairs = [
  ['navy on white', '02234F', 'FFFFFF'],
  ['navy on ground', '02234F', 'F5F7FA'],
  ['white on red (buttons)', 'FFFFFF', 'D90519'],
  ['white on red hover', 'FFFFFF', 'A80412'],
  ['white on navy', 'FFFFFF', '02234F'],
  ['white on navy-800', 'FFFFFF', '0A2F62'],
  ['mid-gray on navy', 'BCC8D8', '02234F'],
  ['slate on white', '4A5668', 'FFFFFF'],
  ['slate on ground', '4A5668', 'F5F7FA'],
  ['red on white', 'D90519', 'FFFFFF'],
  ['red on ground', 'D90519', 'F5F7FA'],
  ['error red on pale red', 'B42318', 'FEF3F2'],
];
// Logo red on navy is only ~2.9:1: red text/icons must never sit on a navy surface.
for (const p of pages) {
  for (const el of p.doc.querySelectorAll('[class*="text-red"]')) {
    for (let a = el.parentNode; a && a.getAttribute; a = a.parentNode) {
      const c = ` ${a.getAttribute('class') || ''} `;
      if (/ bg-navy(-\d+)? /.test(c)) { err(p.url, `red text on navy: <${el.rawTagName} class="${el.getAttribute('class')}">`); break; }
      if (/ bg-(white|ground) /.test(c)) break;
    }
  }
}
const contrast = pairs.map(([label, fg, bg]) => {
  const r = ratio(fg, bg);
  if (r < 4.5) err('contrast', `${label} is ${r.toFixed(2)}:1 (< 4.5)`);
  return [label, r.toFixed(2)];
});

// ------------------------------------------------------------------ output
const verbose = process.argv.includes('--verbose');
console.log(`\n✔ Checked ${pages.length} pages  (surveyingEnabled: ${SURVEY})`);
if (verbose) {
  console.log('\nWord counts:');
  for (const r of report) console.log('  ' + r.join('  '));
  console.log('\nContrast:');
  for (const [l, r] of contrast) console.log(`  ${l}: ${r}:1`);
  console.log('\nJS (gzip) per page, max:', (Math.max(...pages.map((p) => p.jsGzip)) / 1024).toFixed(1), 'KB');
}
if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} warning(s):`);
  for (const w of warnings) console.log('  - ' + w);
}
if (errors.length) {
  console.error(`\n✖ ${errors.length} error(s):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log('✔ All checks passed\n');
