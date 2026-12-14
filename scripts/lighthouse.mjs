/**
 * Lighthouse (mobile) against the local preview server.
 *   1. npm run build
 *   2. npx astro preview          (serves http://localhost:4321)
 *   3. npm run lighthouse [-- /path/ /other/]
 * Set CHROME_PATH if Chrome is not auto-detected. HTML reports go to lighthouse-reports/.
 */
import fs from 'node:fs';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const base = process.env.LH_BASE || 'http://localhost:4321';
const paths = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['/', '/services/stockpile-volume-measurement/', '/drone-mapping/fort-worth/', '/contact/'];

fs.mkdirSync('lighthouse-reports', { recursive: true });
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
});
const rows = [];
let failed = false;
try {
  for (const p of paths) {
    const { lhr, report } = await lighthouse(base + p, { port: chrome.port, output: 'html', logLevel: 'error' }, undefined);
    const s = (k) => Math.round(lhr.categories[k].score * 100);
    const a = lhr.audits;
    const row = {
      page: p,
      perf: s('performance'),
      a11y: s('accessibility'),
      bp: s('best-practices'),
      seo: s('seo'),
      LCP: a['largest-contentful-paint'].displayValue,
      CLS: a['cumulative-layout-shift'].displayValue,
      TBT: a['total-blocking-time'].displayValue,
    };
    rows.push(row);
    if (row.perf < 95 || row.a11y < 95 || row.bp < 95 || row.seo < 100) {
      failed = true;
      const bad = Object.values(lhr.audits)
        .filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'manual')
        .map((x) => `${x.id} (${x.score})`);
      console.log(`  ${p} below target. Failing audits: ${bad.join(', ')}`);
    }
    fs.writeFileSync(`lighthouse-reports/${p.replace(/\//g, '_') || 'home'}.html`, report);
  }
} finally {
  chrome.kill();
}
console.table(rows);
if (failed) process.exitCode = 1;
