/**
 * Generates brand assets so they are reproducible. Everything logo-related is derived from the
 * official logo artwork in brand/logo-source.jpg (white background):
 *   public/logo.png / logo-white.png – full stacked lockup, transparent (navy) and knockout (for navy grounds)
 *   public/logo-mark.{png,webp} / logo-mark-white.{png,webp} – drone + star mark, 2× header size
 *   public/favicon-32.png / favicon-48.png / apple-touch-icon.png / icon-192.png / icon-512.png
 *   public/og/*.png                – 1200×630 Open Graph images per page type
 *   public/img/contours.svg        – low-opacity topographic background texture
 *   src/assets/hero-site-plan.png  – hero illustration (processed to AVIF/WebP by Astro)
 *
 * To use new logo artwork, replace brand/logo-source.jpg (same layout) and run: npm run brand
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import opentype from 'opentype.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', ...p);
const load = (f) => { const b = fs.readFileSync(path.join(root, f)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const fonts = {
  heading: load('brand/fonts/saira-expanded-800.ttf'),
  headingBold: load('brand/fonts/saira-700.ttf'),
  body: load('node_modules/@fontsource/inter/files/inter-latin-600-normal.woff'),
  bodyRegular: load('node_modules/@fontsource/inter/files/inter-latin-400-normal.woff'),
};

// Sampled from the logo artwork.
const NAVY = '#02234F';
const RED = '#D90519';
const GROUND = '#F5F7FA';
const MIDGRAY = '#BCC8D8';

fs.mkdirSync(pub('og'), { recursive: true });
fs.mkdirSync(pub('img'), { recursive: true });
fs.mkdirSync(path.join(root, 'src/assets'), { recursive: true });

/** Text → SVG path, with optional letter spacing (in font units of size). */
function textPath(font, text, x, y, size, { fill = NAVY, tracking = 0, anchor = 'start' } = {}) {
  const width = measure(font, text, size, tracking);
  let cx = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  let d = '';
  for (const ch of text) {
    const glyph = font.charToGlyph(ch);
    d += glyph.getPath(cx, y, size).toPathData(2);
    cx += (glyph.advanceWidth / font.unitsPerEm) * size + tracking;
  }
  return `<path fill="${fill}" d="${d}"/>`;
}
function measure(font, text, size, tracking = 0) {
  let w = 0;
  for (const ch of text) w += (font.charToGlyph(ch).advanceWidth / font.unitsPerEm) * size + tracking;
  return w - tracking;
}
/** Word-wrap a title into lines that fit maxWidth. */
function wrap(font, text, size, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (measure(font, test, size) > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// ---------------------------------------------------------------- logo artwork → web assets
const SRC = path.join(root, 'brand/logo-source.jpg');
// Regions of the 1408×1408 artwork (scaled if the source size differs).
const REGIONS = {
  mark: { left: 225, top: 168, width: 960, height: 790 }, // star, drone and contours
  drone: { left: 380, top: 340, width: 650, height: 530 }, // drone only, for tiny icons
};

/** Remove the white ground: alpha from "distance to white", colour un-premultiplied. */
async function unwhite(img, { knockout = false } = {}) {
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    let a = 1 - Math.min(r, g, b) / 255;
    if (a < 0.05) a = 0;
    const un = (c) => (a ? Math.max(0, Math.min(255, Math.round((c - 255 * (1 - a)) / a))) : 0);
    let [R, G, B] = [un(r), un(g), un(b)];
    const isRed = R > G + 90 && R > B + 70;
    if (knockout && !isRed) {
      [R, G, B] = [255, 255, 255];
      if (a < 0.5) a = Math.min(0.5, a * 1.9); // fine star/contour lines need a lift on navy
    }
    out[j] = R; out[j + 1] = G; out[j + 2] = B; out[j + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}
const meta = await sharp(SRC).metadata();
const k = meta.width / 1408;
const region = (r) => Object.fromEntries(Object.entries(r).map(([key, v]) => [key, Math.round(v * k)]));
const fromSrc = (r) => (r ? sharp(SRC).extract(region(r)) : sharp(SRC));
const toBuf = async (s) => s.png().toBuffer();
const trimmed = async (s) => sharp(await toBuf(s)).trim({ threshold: 1 });

for (const knockout of [false, true]) {
  const suffix = knockout ? '-white' : '';
  // Full stacked lockup (used for schema.org logo, social, print).
  const full = await trimmed(await unwhite(fromSrc(), { knockout }));
  await sharp(await toBuf(full)).resize({ width: 1000, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(pub(`logo${suffix}.png`));
  // Mark: displayed 52px tall in the header → 2× = 104px.
  const mark = sharp(await toBuf(await trimmed(await unwhite(fromSrc(REGIONS.mark), { knockout }))));
  const markBuf = await mark.resize({ height: 104 }).png().toBuffer();
  await sharp(markBuf).png({ compressionLevel: 9 }).toFile(pub(`logo-mark${suffix}.png`));
  await sharp(markBuf).webp({ quality: 92, alphaQuality: 100 }).toFile(pub(`logo-mark${suffix}.webp`));
  if (!knockout) {
    const m = await sharp(markBuf).metadata();
    fs.writeFileSync(
      path.join(root, 'src/data/logo.json'),
      JSON.stringify({ src: '/logo-mark.png', webp: '/logo-mark.webp', white: '/logo-mark-white.png', whiteWebp: '/logo-mark-white.webp', width: m.width, height: m.height }, null, 2) + '\n',
    );
  }
}
const markWhite = await toBuf(await trimmed(await unwhite(fromSrc(REGIONS.mark), { knockout: true })));
const droneWhite = await toBuf(await trimmed(await unwhite(fromSrc(REGIONS.drone), { knockout: true })));

/** Navy square with the white drone centred at `scale` of the side. */
async function icon(file, n, scale, { radius = 0, art = droneWhite } = {}) {
  const inner = await sharp(art).resize({ width: Math.round(n * scale), height: Math.round(n * scale), fit: 'inside' }).toBuffer();
  const im = await sharp(inner).metadata();
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}"><rect width="${n}" height="${n}" rx="${radius}" fill="${NAVY}"/></svg>`;
  await sharp(Buffer.from(bg))
    .composite([{ input: inner, left: Math.round((n - im.width) / 2), top: Math.round((n - im.height) / 2 + n * 0.02) }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}
await icon(pub('favicon-32.png'), 32, 0.86, { radius: 6 });
await icon(pub('favicon-48.png'), 48, 0.84, { radius: 8 });
await icon(pub('apple-touch-icon.png'), 180, 0.74);
await icon(pub('icon-192.png'), 192, 0.66); // maskable: keep inside the 80% safe zone
await icon(pub('icon-512.png'), 512, 0.66);
for (const old of ['favicon.svg', 'emblem.svg', 'logo.svg', 'logo-header.png', 'logo-header.webp']) fs.rmSync(pub(old), { force: true });
console.log(`• logo assets from brand/logo-source.jpg (${meta.width}×${meta.height})`);

// ---------------------------------------------------------------- contour generator
/** Deterministic pseudo-random. */
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
/** Closed wobbly contour rings around a centre, like a hill on a topo map. */
function contourRings(cx, cy, baseR, count, step, seed, { sx = 1, sy = 1 } = {}) {
  const r = rng(seed);
  const harmonics = Array.from({ length: 4 }, (_, i) => ({ k: i + 2, a: 0.04 + r() * 0.1, p: r() * Math.PI * 2 }));
  const rings = [];
  for (let n = 0; n < count; n++) {
    const R = baseR + n * step;
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const t = (i / 72) * Math.PI * 2;
      let m = 1;
      for (const h of harmonics) m += h.a * Math.sin(h.k * t + h.p + n * 0.18);
      pts.push([cx + Math.cos(t) * R * m * sx, cy + Math.sin(t) * R * m * sy]);
    }
    rings.push(smooth(pts));
  }
  return rings;
}
/** Catmull-Rom → cubic Bézier path (closed). */
function smooth(pts) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[pts.length - 2];
    const p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[1];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

// ---------------------------------------------------------------- background texture
{
  const W = 1200, H = 800;
  const rings = [
    ...contourRings(260, 220, 30, 14, 26, 7),
    ...contourRings(930, 560, 20, 16, 24, 11),
    ...contourRings(1150, 60, 40, 8, 30, 3),
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#7C8BA0" stroke-width="1.2">${rings
    .map((d, i) => `<path d="${d}"${i % 5 === 4 ? ' stroke-width="2"' : ''}/>`)
    .join('')}</g></svg>\n`;
  fs.writeFileSync(pub('img', 'contours.svg'), svg);
}

// ---------------------------------------------------------------- hero illustration
{
  const W = 1600, H = 1100;
  const label = (t, x, y, size = 22, fill = NAVY) => textPath(fonts.body, t, x, y, size, { fill, tracking: 1 });
  const rings = [
    ...contourRings(380, 330, 40, 13, 30, 21),
    ...contourRings(1300, 860, 30, 14, 28, 5),
    ...contourRings(1350, 180, 50, 7, 34, 17),
  ];
  const gcp = (x, y, id) => `<g transform="translate(${x} ${y})">
    <rect x="-18" y="-18" width="36" height="36" fill="#fff" stroke="${NAVY}" stroke-width="3"/>
    <path d="M-18 -18 L0 0 L-18 18 Z M18 -18 L0 0 L18 18 Z" fill="${NAVY}"/>
    <circle r="34" fill="none" stroke="${RED}" stroke-width="3"/>
    <path d="M0 -48v14M0 34v14M-48 0h14M34 0h14" stroke="${RED}" stroke-width="3"/>
    ${label(id, 44, -30, 22)}
  </g>`;
  const pile = (cx, cy, rx, ry, n, id) =>
    `<g>${Array.from({ length: n }, (_, i) => {
      const k = 1 - i / n;
      return `<ellipse cx="${cx}" cy="${cy - i * 3}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k).toFixed(1)}" fill="${i === 0 ? '#E7D9C3' : 'none'}" stroke="#8A6B45" stroke-width="2"/>`;
    }).join('')}<path d="M${cx - rx} ${cy}h${rx * 2}" stroke="${RED}" stroke-width="2" stroke-dasharray="8 6"/>${label(id, cx - rx, cy + ry + 34, 22)}</g>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${GROUND}"/>
  <g stroke="#D6DDE6" stroke-width="1">${Array.from({ length: 41 }, (_, i) => `<path d="M${i * 40} 0V${H}"/>`).join('')}${Array.from({ length: 28 }, (_, i) => `<path d="M0 ${i * 40}H${W}"/>`).join('')}</g>
  <g fill="none" stroke="#9AA8BA" stroke-width="2">${rings.map((d, i) => `<path d="${d}"${i % 5 === 4 ? ' stroke-width="3.5" stroke="#7C8BA0"' : ''}/>`).join('')}</g>
  <!-- access road -->
  <path d="M0 980 C 300 960 520 900 640 760 S 820 520 1000 470 L1600 420" fill="none" stroke="#C9CFD8" stroke-width="70"/>
  <path d="M0 980 C 300 960 520 900 640 760 S 820 520 1000 470 L1600 420" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="26 22"/>
  <!-- building pad -->
  <g transform="translate(760 150)">
    <rect width="470" height="250" fill="#DCE3EC" stroke="${NAVY}" stroke-width="5"/>
    <rect x="22" y="22" width="426" height="206" fill="none" stroke="${NAVY}" stroke-width="2" stroke-dasharray="14 10"/>
    ${label('BUILDING PAD  FFE 612.50', 30, 290, 24)}
  </g>
  <!-- detention pond -->
  <path d="M190 640 q 120 -60 250 -10 q 90 60 30 150 q -120 90 -250 40 q -110 -70 -30 -180z" fill="#CFE0EE" stroke="${NAVY}" stroke-width="3"/>
  ${label('DETENTION', 245, 735, 22)}
  ${pile(1060, 760, 120, 70, 7, 'STOCKPILE A')}
  ${pile(1340, 620, 90, 55, 6, 'STOCKPILE B')}
  <!-- cut / fill hatch -->
  <g opacity=".85"><rect x="540" y="430" width="200" height="140" fill="none" stroke="${RED}" stroke-width="3"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${540 + i * 20} 570 l 20 -20" stroke="${RED}" stroke-width="2"/>`).join('')}
  ${label('CUT  -2.4 FT', 548, 600, 22)}</g>
  ${gcp(140, 160, 'GCP-01')}${gcp(1450, 330, 'GCP-02')}${gcp(820, 980, 'GCP-03')}${gcp(170, 1000, 'CHK-04')}
  <!-- north arrow -->
  <g transform="translate(1500 990)"><circle r="54" fill="#fff" stroke="${NAVY}" stroke-width="3"/><polygon points="0,-44 16,20 0,8 -16,20" fill="${NAVY}"/>${textPath(fonts.heading, 'N', 0, -60, 34, { anchor: 'middle' })}</g>
  <!-- scale bar -->
  <g transform="translate(1040 1040)"><rect width="100" height="14" fill="${NAVY}"/><rect x="100" width="100" height="14" fill="#fff" stroke="${NAVY}" stroke-width="2"/><rect x="200" width="100" height="14" fill="${NAVY}"/>${label('0', -6, -10, 20)}${label('100 FT', 262, -10, 20)}</g>
  <rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="${NAVY}" stroke-width="4"/>
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(root, 'src/assets/hero-site-plan.png'));
}

// ---------------------------------------------------------------- Open Graph images
const ogPages = {
  default: { eyebrow: 'DFW Construction Drone Mapping', title: 'Lone Star Aerial Mapping' },
  home: { eyebrow: 'Dallas–Fort Worth', title: 'Drone Mapping for DFW Construction Sites' },
  services: { eyebrow: 'Services', title: 'Drone Mapping Services for Construction' },
  pricing: { eyebrow: 'Monthly Plans', title: 'Drone Mapping Packages & Progress Plans' },
  industries: { eyebrow: 'Industries', title: 'Site Data for GCs, Civil Contractors & Developers' },
  'service-area': { eyebrow: 'Service Area', title: 'Drone Mapping Across the DFW Metroplex' },
  blog: { eyebrow: 'Field Notes', title: 'Drone Mapping Guides for Construction Teams' },
  about: { eyebrow: 'About', title: 'Pilot and Surveyor on One Team' },
  contact: { eyebrow: 'Get a Quote', title: 'Tell Us About Your Site' },
  faq: { eyebrow: 'FAQ', title: 'Drone Mapping Questions, Answered Plainly' },
  'how-it-works': { eyebrow: 'How It Works', title: 'From Flight Plan to Deliverables' },
  projects: { eyebrow: 'Sample Work', title: 'Projects & Sample Deliverables' },
};
for (const [slug, { eyebrow, title }] of Object.entries(ogPages)) {
  const W = 1200, H = 630;
  let size = 76;
  let lines = wrap(fonts.heading, title.toUpperCase(), size, 1040);
  if (lines.length > 3) { size = 62; lines = wrap(fonts.heading, title.toUpperCase(), size, 1040); }
  const eyebrowY = 226;
  const startY = eyebrowY + 34 + size;
  const rings = [...contourRings(1040, 120, 30, 12, 26, 9), ...contourRings(120, 600, 20, 10, 28, 13)];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${NAVY}"/>
  <g fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1.5">${rings.map((d) => `<path d="${d}"/>`).join('')}</g>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="${RED}"/>
  ${textPath(fonts.heading, 'LONE STAR', 214, 112, 44, { fill: '#fff', tracking: 1 })}
  <rect x="214" y="128" width="40" height="3" fill="${RED}"/>
  ${textPath(fonts.headingBold, 'AERIAL MAPPING', 264, 138, 20, { fill: '#fff', tracking: 7 })}
  <rect x="84" y="${eyebrowY - 12}" width="44" height="4" fill="${RED}"/>
  ${textPath(fonts.headingBold, eyebrow.toUpperCase(), 142, eyebrowY, 26, { fill: '#fff', tracking: 5 })}
  ${lines.map((l, i) => textPath(fonts.heading, l, 80, startY + i * size * 1.02, size, { fill: '#fff' })).join('')}
  ${textPath(fonts.bodyRegular, 'Drone mapping, volumes & progress monitoring · Dallas–Fort Worth', 84, 572, 26, { fill: MIDGRAY })}
</svg>`;
  const ogMark = await sharp(markWhite).resize({ height: 96 }).toBuffer();
  await sharp(Buffer.from(svg)).composite([{ input: ogMark, left: 80, top: 52 }]).png({ compressionLevel: 9, palette: true }).toFile(pub('og', `${slug}.png`));
}
console.log(`• wrote contours, hero and ${Object.keys(ogPages).length} OG images`);

