/**
 * Generates brand assets from code so they are reproducible:
 *   public/emblem.svg              – emblem only (circle + crosshair ticks + star)
 *   public/favicon.svg / favicon-32.png / apple-touch-icon.png / icon-192.png / icon-512.png
 *   public/logo.png + logo.svg     – PLACEHOLDER horizontal lockup (only written if logo.png is missing,
 *                                    or with --force-logo)
 *   public/og/*.png                – 1200×630 Open Graph images per page type
 *   public/img/contours.svg        – low-opacity topographic background texture
 *   src/assets/hero-site-plan.png  – hero illustration (processed to AVIF/WebP by Astro)
 *
 * Run: npm run brand   (add -- --force-logo to overwrite public/logo.png)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import opentype from 'opentype.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', ...p);
const fontDir = path.join(root, 'node_modules/@fontsource');
const load = (f) => { const b = fs.readFileSync(path.join(fontDir, f)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const fonts = {
  heading: load('barlow-condensed/files/barlow-condensed-latin-800-normal.woff'),
  headingBold: load('barlow-condensed/files/barlow-condensed-latin-700-normal.woff'),
  body: load('inter/files/inter-latin-600-normal.woff'),
  bodyRegular: load('inter/files/inter-latin-400-normal.woff'),
};

const NAVY = '#0E1A2B';
const ORANGE = '#F28C28';
const GROUND = '#F5F7FA';
const MIDGRAY = '#B7C2D0';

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

/** Five-point star centred on (cx, cy). */
function star(cx, cy, r, inner = 0.42) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

/** Emblem group in a 64×64 box. `ring` = colour of the crosshair ticks. */
function emblem({ x = 0, y = 0, size = 64, ticks = ORANGE, bg = NAVY } = {}) {
  const s = size / 64;
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <circle cx="32" cy="32" r="27" fill="${bg}"/>
  <circle cx="32" cy="32" r="22.5" fill="none" stroke="${MIDGRAY}" stroke-opacity=".55" stroke-width="1"/>
  <g stroke="${ticks}" stroke-width="3" stroke-linecap="square">
    <line x1="32" y1="1.5" x2="32" y2="11"/><line x1="32" y1="53" x2="32" y2="62.5"/>
    <line x1="1.5" y1="32" x2="11" y2="32"/><line x1="53" y1="32" x2="62.5" y2="32"/>
  </g>
  <polygon fill="${ORANGE}" points="${star(32, 33, 15)}"/>
</g>`;
}

// ---------------------------------------------------------------- emblem + favicons
const emblemSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${emblem()}</svg>\n`;
fs.writeFileSync(pub('emblem.svg'), emblemSvg);
fs.writeFileSync(pub('favicon.svg'), emblemSvg);

async function png(svg, file, w, h = w) {
  await sharp(Buffer.from(svg)).resize(w, h).png({ compressionLevel: 9 }).toFile(file);
}
await png(emblemSvg, pub('favicon-32.png'), 32);
const touch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="${NAVY}"/>${emblem({ x: 22, y: 22, size: 136, ticks: ORANGE })}</svg>`;
await png(touch, pub('apple-touch-icon.png'), 180);
const maskable = (n) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}"><rect width="${n}" height="${n}" fill="${NAVY}"/>${emblem({ x: n * 0.2, y: n * 0.2, size: n * 0.6 })}</svg>`;
await png(maskable(192), pub('icon-192.png'), 192);
await png(maskable(512), pub('icon-512.png'), 512);

// ---------------------------------------------------------------- placeholder logo lockup
const force = process.argv.includes('--force-logo');
if (force || !fs.existsSync(pub('logo.png'))) {
  const W = 1200, H = 300;
  const tx = 330;
  const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  ${emblem({ x: 20, y: 20, size: 260 })}
  ${textPath(fonts.heading, 'LONE STAR', tx, 172, 172, { fill: NAVY, tracking: 2 })}
  <rect x="${tx + 4}" y="192" width="${measure(fonts.heading, 'LONE STAR', 172, 2) - 4}" height="7" fill="${ORANGE}"/>
  ${textPath(fonts.headingBold, 'AERIAL MAPPING', tx + 4, 262, 54, { fill: ORANGE, tracking: 15.5 })}
</svg>`;
  fs.writeFileSync(pub('logo.svg'), logo);
  await png(logo, pub('logo.png'), W, H);
  console.log('• wrote PLACEHOLDER public/logo.png + logo.svg (replace with the real logo)');
} else {
  console.log('• public/logo.png exists — left untouched');
}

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
    <circle r="34" fill="none" stroke="${ORANGE}" stroke-width="3"/>
    <path d="M0 -48v14M0 34v14M-48 0h14M34 0h14" stroke="${ORANGE}" stroke-width="3"/>
    ${label(id, 44, -30, 22)}
  </g>`;
  const pile = (cx, cy, rx, ry, n, id) =>
    `<g>${Array.from({ length: n }, (_, i) => {
      const k = 1 - i / n;
      return `<ellipse cx="${cx}" cy="${cy - i * 3}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k).toFixed(1)}" fill="${i === 0 ? '#E7D9C3' : 'none'}" stroke="#8A6B45" stroke-width="2"/>`;
    }).join('')}<path d="M${cx - rx} ${cy}h${rx * 2}" stroke="${ORANGE}" stroke-width="2" stroke-dasharray="8 6"/>${label(id, cx - rx, cy + ry + 34, 22)}</g>`;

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
  <g opacity=".85"><rect x="540" y="430" width="200" height="140" fill="none" stroke="${ORANGE}" stroke-width="3"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M${540 + i * 20} 570 l 20 -20" stroke="${ORANGE}" stroke-width="2"/>`).join('')}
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
  const size = 92;
  const lines = wrap(fonts.heading, title.toUpperCase(), size, 960);
  const startY = 330 - ((lines.length - 1) * size * 0.98) / 2 + 20;
  const rings = [...contourRings(1040, 120, 30, 12, 26, 9), ...contourRings(120, 600, 20, 10, 28, 13)];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${NAVY}"/>
  <g fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1.5">${rings.map((d) => `<path d="${d}"/>`).join('')}</g>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="${ORANGE}"/>
  ${emblem({ x: 80, y: 62, size: 96 })}
  ${textPath(fonts.heading, 'LONE STAR AERIAL MAPPING', 196, 126, 40, { fill: '#fff', tracking: 3 })}
  ${textPath(fonts.headingBold, eyebrow.toUpperCase(), 84, startY - size + 6, 30, { fill: ORANGE, tracking: 5 })}
  ${lines.map((l, i) => textPath(fonts.heading, l, 80, startY + 20 + i * size * 0.98, size, { fill: '#fff' })).join('')}
  ${textPath(fonts.bodyRegular, 'Drone mapping, volumes & progress monitoring · Dallas–Fort Worth', 84, 570, 26, { fill: MIDGRAY })}
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(pub('og', `${slug}.png`));
}
console.log(`• wrote emblem, favicons, contours, hero and ${Object.keys(ogPages).length} OG images`);

// ---------------------------------------------------------------- header-sized logo + dimensions
{
  const meta = await sharp(pub('logo.png')).metadata();
  const h = 96; // 2× the 48px display height
  const w = Math.round((meta.width / meta.height) * h);
  await sharp(pub('logo.png')).resize({ height: h }).png({ compressionLevel: 9 }).toFile(pub('logo-header.png'));
  await sharp(pub('logo.png')).resize({ height: h }).webp({ quality: 90 }).toFile(pub('logo-header.webp'));
  fs.writeFileSync(
    path.join(root, 'src/data/logo.json'),
    JSON.stringify({ src: '/logo-header.png', webp: '/logo-header.webp', width: w, height: h, original: { width: meta.width, height: meta.height } }, null, 2) + '\n',
  );
  console.log(`• header logo ${w}×${h} from logo.png ${meta.width}×${meta.height}`);
}
