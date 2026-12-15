# Lone Star Aerial Mapping — website

Marketing website for **Lone Star Aerial Mapping**, a drone mapping company serving construction across Dallas–Fort Worth.

- **Stack:** Astro 7 (static output), Tailwind CSS 4, TypeScript, self-hosted fonts (Saira Expanded + Saira + Inter).
- **Hosting:** Netlify (config in `netlify.toml`). The quote form runs through a Netlify Function.
- **JavaScript:** about 3 KB gzipped per page (mobile menu, form validation and click tracking). No frameworks.
- **One settings file:** every business fact lives in [`src/data/site.ts`](src/data/site.ts).

---

## 1. Run it

You need Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

The dev server runs at http://localhost:4321 and reloads as you edit.

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server with live reload |
| `npm run build` | Regenerates brand assets → builds to `dist/` → runs the quality checks (the build **fails** if a check fails) |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run check:site` | Re-runs the quality checks on `dist/` (add `-- --verbose` for word counts, contrast ratios and JS size) |
| `npm run lighthouse` | Lighthouse (mobile) on Home, a service page, a city page and Contact. Needs `npm run preview` running first. Set `CHROME_PATH` if Chrome is not found automatically. |
| `npm run brand` | Regenerates the logo files, favicon set, OG images, contour texture and hero illustration from `brand/logo-source.jpg` |
| `npm run check` | TypeScript and Astro type check |

### What `npm run build` checks

`scripts/check-site.mjs` fails the build if any of these are wrong:

- Duplicate `<title>` or meta description on any two pages; titles over 60 characters or descriptions over 155
- Not exactly one H1; missing canonical, Open Graph or Twitter tags; missing breadcrumbs on an inner page
- A broken internal link or in-page anchor
- Images without alt text or width/height; decorative SVGs not hidden from screen readers; form fields without labels
- JSON-LD that does not parse, contains a `[PLACEHOLDER]`, or contains review/rating markup
- The words "Areal", "survey-grade", "revolutionize", "cutting-edge" or "unlock"
- **Surveying rules** (section 3): the footer disclaimer or firm statement is missing, or a survey page or survey headline appears while surveying is switched off
- Service pages under 800 words, industry pages under 500, city pages under 500 words or under 40% unique, blog posts outside 1,000–1,500 words
- Service pages that link to fewer than 2 other services or 3 city pages, or not to the quote page; city pages that do not link to every service
- `/thank-you/` indexable or in the sitemap; robots.txt missing the sitemap
- More than 50 KB of gzipped JavaScript on a page
- Brand colour pairs below WCAG AA contrast (4.5:1)

---

## 2. Editing business facts: `src/data/site.ts`

Open [`src/data/site.ts`](src/data/site.ts). Every value written like `'[THIS]'` is a placeholder. Replace the whole value, brackets included:

```ts
phone: {
  display: '(214) 555-0123',   // how it is shown on the page
  e164: '+12145550123',        // used for tap-to-call links
},
email: 'ian@lonestaraerialmapping.com',
```

While a value is still a placeholder:

- it shows on the page **in brackets with a dashed red outline**, so it is easy to spot, and
- it is **left out of the structured data** that Google reads.

The phone number becomes a working tap-to-call link as soon as `e164` is filled in. Until then, Call buttons go to the Contact page.

Everything else reads from this file: the header, footer, mobile call bar, every meta tag and every JSON-LD block.

Other content files:

| File | What is in it |
|---|---|
| `src/data/services.ts` | All service page copy, deliverables, FAQs |
| `src/data/industries.ts` | The four industry pages |
| `src/data/cities.ts` | The ten city pages (local copy, airspace notes, neighbours, map positions) |
| `src/data/faq.ts` | The main FAQ (18 questions) |
| `src/content/blog/*.md` | Blog posts |

---

## 3. The surveying switch (read this before offering surveying)

Texas regulates land surveying under the Professional Land Surveying Practices Act (Texas Occupations Code ch. 1071), administered by **TBPELS**. A business that offers surveying to the public must be **registered with TBPELS as a surveying firm** and must employ an RPLS full-time.

`site.ts` has a switch:

```ts
surveyingEnabled: false,
```

| | `false` (default) | `true` |
|---|---|---|
| Drone Topographic Surveys page (`/services/drone-topographic-survey/`) | Not built | Built and linked everywhere |
| Wording | Mapping only. No survey offers. | "Mapping & surveying", sealed topo offers, RPLS seals survey work |
| Footer on every page | Mapping-only disclaimer | *"Lone Star Aerial Mapping — TBPELS Surveying Firm Registration No. … Surveying services are performed under the responsible charge of …, RPLS"* (adds "No. …" only if `rplsNumber` is filled) |
| Firm number on About and Contact | Hidden | Shown |
| Pricing | "Cut/Fill, Overlays & 3D" card | "Sealed Drone Topographic Survey — quoted per site" card |
| Quote form | No topo checkbox | "Drone Topographic Surveys" checkbox |
| FAQ "Can you provide a sealed topographic survey?" | Explains that surveying is offered only through a TBPELS-registered firm | "Yes, our RPLS signs and seals it" |
| Schema | No survey service, no firm credential | Topographic surveying listed; firm registration credential (once the number is filled in) |
| Home hero option B | Not allowed | Allowed (see below) |

**To turn surveying on:**

1. Fill in `surveyor.firmRegistrationNumber` (`surveyor.name` is already set; `surveyor.rplsNumber` is optional). Before launch, confirm with TBPELS whether the RPLS license number must appear alongside the firm statement when surveying is offered.
2. Set `surveyingEnabled: true`.
3. Run `npm run build`. The checks confirm the firm statement is in every footer.

The stockpile, progress and other mapping pages always carry a short note: *"Mapping, volume and progress deliverables are aerial data products, not land surveys, unless issued as a signed and sealed survey by our Registered Professional Land Surveyor."*

**Boundary, ALTA/NSPS, construction staking and as-built *survey* pages are intentionally not built.** Add them only after the RPLS confirms they are offered (copy an entry in `src/data/services.ts`, give it `survey: true`, and write its copy; make clear that boundary work involves research and field work by the RPLS, not just a drone flight). Do not describe accuracy with numbers until `accuracySpec` is filled in.

### Home hero A/B test

`homeHeroVariant: 'a'` shows *"Drone Mapping for DFW Construction Sites"*. `'b'` shows *"Drone Mapping & Surveying for DFW Construction"* with the subhead *"FAA-certified pilots and a Texas-licensed surveyor on one team."* Option B is used **only when `surveyingEnabled` is true**. To run a true split test on Netlify, deploy each variant on its own branch and use Netlify's Split Testing, then compare the `quote_cta_click` and `quote_submit` events.

---

## 4. Placeholders: complete list

### `src/data/site.ts`

| Line | Placeholder | Notes |
|---|---|---|
| 50 | `url: 'https://lonestaraerialmapping.com'` | Set. Buy this domain and connect it in Netlify (section 9). Used for canonical URLs, the sitemap and schema. |
| 57 | `(817) 403-9916` | Set. Display format |
| 59 | `+18174039916` | Set. Same number in E.164 (makes tap-to-call work) |
| 61 | `[EMAIL]` | |
| 63 | `Monday–Saturday, 9:00 am – 5:00 pm` | Set. Shown on Contact; `openingHours` feeds Google |
| 65 | `2–3` | Set. Turnaround in business days, shown as "Data in 2–3 business days" |
| 67 | `[ACCURACY SPEC]` | e.g. "±0.10 ft vertical RMSE on checkpoints". Shown only once filled. |
| 71 | `[DRONE MODEL]` | Shown on How It Works only once both equipment values are filled |
| 72 | `[PROCESSING SOFTWARE]` | |
| 77–80 | `[PRICE]` ×4 | Single site map, volume report, bi-weekly and weekly progress plans |
| 81 | `[MINIMUM TERM]` | Progress plan minimum term |
| 97 | ~~`[SURVEYOR NAME]`~~ | Filled in: Michael Black |
| 99 | `rplsNumber: ''` | Left blank on purpose so the RPLS license number is not shown. Type it in to show it on the footer, About and Contact pages. |
| 101 | `[FIRM NUMBER]` | TBPELS Surveying Firm Registration No. Required before `surveyingEnabled = true`. |
| 105 | `[GENERAL LIABILITY / DRONE LIABILITY / PROFESSIONAL LIABILITY]` | Insurance coverage, shown on About |
| 108 | `tbpelsLookupUrl` **[VERIFY]** | Points to the TBPELS home page (`https://pels.texas.gov/`). The direct RPLS search page could not be confirmed from the build machine; paste the exact roster-search URL if you want a deep link. |
| 113 | `social: { … }` | LinkedIn, Facebook, Instagram, YouTube, Google Business Profile URLs (schema `sameAs` and footer). Empty values are hidden. |
| 136 | `[FORM ENDPOINT]` | Where quote leads are delivered (see section 6) |
| 146–153 | `analytics` | Provider, ID and Search Console / Bing verification codes (section 8) |

### Page content

| File | Placeholder |
|---|---|
| `src/pages/about.astro` line 56 | `[ADD PHOTO: Ian Black]` |
| `src/pages/about.astro` line 62 | `[ADD PHOTO: RPLS]` |
| `src/pages/projects.astro` line 25 | `[ADD PROJECT]` ×6 slots (see section 7) |
| `src/data/services.ts` lines 125, 207, 285, 368, 456, 541, 618 | `[ADD SAMPLE …]`: one sample-deliverable image per service |

To find any placeholders that are left, search the code:

```bash
grep -rnE "\[[A-Z][^]]*\]" src --include=*.ts --include=*.astro --include=*.md
```

On the live pages, leftover placeholders have the dashed red outline.

### Pricing reference (owner only, not published)

2026 published industry rates, for your reference when setting prices:

- Basic orthomosaics: about **$10–$30 per acre**, with small-site project minimums
- Engineering topo with GCPs: about **$50–$150 per acre**
- Stockpile measurements: roughly **$350–$1,800 per flight**, depending on size
- Monthly progress retainers: roughly **$1,500–$5,000 per month**, depending on visit count and deliverables

---

## 5. Adding a blog post

1. Create `src/content/blog/your-post-slug.md`. The file name becomes the URL (`/blog/your-post-slug/`).
2. Start with this front matter:

   ```md
   ---
   title: "Full headline shown on the page"
   seoTitle: "Shorter title for Google, 60 characters max"
   description: "Meta description, 155 characters max."
   pubDate: 2027-01-15
   author: "Ian Black"
   ---
   ```

   Optional: `updatedDate`, `image` (defaults to `/og/blog.png`), and `draft: true` to hide a post.
3. Write in Markdown, with `##` for sections (the page already has the H1). Link to services and the quote page, e.g. `[request a quote](/contact/)`.
4. Run `npm run build`. It fails if the title or description is too long, if a link is broken, or if the post is outside 1,000–1,500 words. (To allow shorter posts, edit the word range in `scripts/check-site.mjs`.)

---

## 6. The quote form

- The form is `src/components/QuoteForm.astro`. Its fields and validation rules live in `src/lib/quote.ts`, which the browser and the server **share**, so both check the same rules.
- The browser posts to `/.netlify/functions/quote` (`netlify/functions/quote.mts`). That function re-validates every field, silently drops bots that fill the hidden honeypot field, and forwards the lead as JSON to your form service.
- **Connected via Web3Forms:**
  - Set `WEB3FORMS_ACCESS_KEY` in Netlify → Project configuration → Environment variables. The key is read at build time, so redeploy after changing it.
  - When the key is present, the browser posts straight to Web3Forms. Web3Forms' free plan rejects server-side submissions, so the Netlify Function is skipped.
  - Browser-side validation and the honeypot (`botcheck`) still apply. Without JavaScript, Web3Forms redirects to /thank-you/.
  - The key is public by design: it only identifies the inbox.
- **Without a key**, the form posts to the Netlify Function, which validates server-side and forwards to `FORM_ENDPOINT`, for example a Formspree URL.
- Until an endpoint is set, the function answers "The form is not connected yet. Please call or email us."
- On success, visitors land on `/thank-you/` (noindex, not in the sitemap), which you can use as a conversion goal.
- With JavaScript turned off, the form still works: it posts normally and is redirected to `/thank-you/` or back to `/contact/?error=1`.
- No reCAPTCHA. If spam becomes a problem, turn on your form service's spam filter first.

---

## 7. Adding project photos

1. Put images in `src/assets/projects/` (JPG or PNG, at least 1600 px wide). Astro converts them to AVIF/WebP and adds width/height and lazy loading.
2. In `src/pages/projects.astro`, replace an `<ImageSlot …/>` with:

   ```astro
   ---
   import { Image } from 'astro:assets';
   import frisco from '../assets/projects/frisco-logistics-ortho.jpg';
   ---
   <figure>
     <Image src={frisco} alt="Orthomosaic of a 40-acre logistics site in Frisco during mass grading" widths={[480, 800, 1200]} sizes="(min-width: 1024px) 33vw, 100vw" />
     <figcaption>Logistics site, Frisco · Orthomosaic used for bi-weekly OAC meetings · March 2027</figcaption>
   </figure>
   ```

3. Write factual alt text and captions. **Only use real work, with the client's permission.**
4. Do the same for the sample-deliverable slots on each service page (the `sampleLabel` slot in `src/pages/services/[slug].astro`) and the team photos on About.

---

## 8. Analytics and Search Console

In `site.ts` → `analytics`:

```ts
provider: 'plausible',              // or 'ga4', or 'none'
plausibleDomain: 'lonestaraerialmapping.com',
ga4Id: '',                          // e.g. 'G-XXXXXXXXXX' when provider is 'ga4'
googleSiteVerification: '',         // content="..." value from Search Console's HTML-tag method
bingSiteVerification: '',
```

Nothing loads until a provider and ID are set. These events fire automatically:

| Event | When |
|---|---|
| `quote_submit` | The quote form was sent successfully |
| `quote_thank_you_view` | The thank-you page loaded |
| `tel_click` | Any tap-to-call link (with its location: header, hero, mobile bar…) |
| `mailto_click` | Any email link |
| `quote_cta_click` | Any "Get a Quote" button (with its location) |

In Plausible, add these as custom-event goals. In GA4, mark `quote_submit` as a key event. If you switch to GA4, update the Analytics paragraph on the Privacy page.

---

## 9. Deploying to Netlify

**The site has not been deployed or pushed anywhere.**

1. Put the project in a Git repository (GitHub, GitLab or Bitbucket).
2. In Netlify: **Add new site → Import an existing project →** pick the repo. Netlify reads `netlify.toml` (build: `npm run build`, publish: `dist`, functions: `netlify/functions`, Node 22).
3. Add the `WEB3FORMS_ACCESS_KEY` environment variable (section 6).
4. Deploy, then test the quote form on the Netlify preview URL.
5. **Connect the domain:** Netlify → Domain management → Add a domain → enter `lonestaraerialmapping.com`. Either point your registrar's nameservers to Netlify DNS (simplest), or add the A/CNAME records Netlify shows. HTTPS is issued automatically. Set the primary domain (with or without `www`) to match `url` in `site.ts`.
6. Submit `https://yourdomain/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.

### Switching hosts

- **Vercel / Cloudflare Pages:** the static site (`dist/`) works as-is: build command `npm run build`, output `dist`. Move the cache and security headers from `netlify.toml` into `vercel.json` or `public/_headers` (Cloudflare uses the same `_headers` format).
- The **quote function** is Netlify-specific. On another host, either set `form.action` in `site.ts` to your Formspree/Web3Forms URL (the provider then does the server-side checks, and the honeypot field is still sent), or port `netlify/functions/quote.mts` to a Vercel Function or Cloudflare Pages Function. The logic is plain `Request → Response`, so it moves over with only small changes.

---

## 10. Local SEO checklist (for the owner)

- [ ] **Google Business Profile** as a *service-area business* with the address hidden. Primary category: the closest match to "Drone service" (or "Aerial photographer"); add relevant secondary categories that are available. Add the same cities as the site (Dallas, Fort Worth, Northlake, Denton, Frisco, McKinney, Plano, Arlington, Irving, Prosper/Celina).
- [ ] **NAP consistency:** use exactly the same business name, phone and website URL everywhere (site, Google, Bing, Apple, Yelp, LinkedIn, associations). Always "Aerial", never "Areal".
- [ ] Submit the sitemap in **Google Search Console** and **Bing Webmaster Tools**, and add their verification codes in `site.ts`.
- [ ] Claim **Bing Places**, **Apple Business Connect**, **Yelp**, and a **LinkedIn company page**. Add the profile URLs to `site.ts` → `social`.
- [ ] Join local contractor associations where membership makes sense (e.g. **AGC Texas chapters**, **NTCA**) and get listed in their member directories.
- [ ] **Ask happy clients for Google reviews.** Do not add review or rating markup to the site.
- [ ] Add **real project photos** to the Projects page and the service-page sample slots as jobs come in (with client permission).
- [ ] Post on Google Business Profile occasionally (new project photos, blog posts).

---

## 11. Faith, insurance and bios

- **Surveyor relationship:** Michael Black, RPLS owns Trinity Land Surveying LLC, a separate company (`site.surveyor.firm`). He is not an owner or employee of Lone Star Aerial Mapping; the site says Lone Star is *partnered with* Trinity. The `surveyingEnabled` copy ("our RPLS", "our survey team") assumes an RPLS inside the firm, so rewrite it before ever turning that flag on.
- **Faith:** the business is presented as Christian-owned, with family roots in Texas land surveying.
  - Home page "Our foundation" section with Proverbs 11:1, footer verse (Colossians 3:23), About page "Faith and family", and the trust strip item.
  - Verses (NIV) live in `site.faith` in `src/data/site.ts`.
- **Insurance:** `site.insurance.active` is `false` until the policy is bound. While false, the site makes no "Fully insured" / certificate-of-insurance claim anywhere. Set it to `true` (and fill `insurance.coverage`) once the policy is active.
- **Bios:** `site.owner.bio` and `site.surveyor.bio`.
- **Privacy and Terms:** written for this site (Netlify, Web3Forms, Google Workspace; no analytics). Update the `updated` date in each page when you change them. An attorney review is still a good idea.

## 12. Brand notes

- **Logo:** the official artwork is `brand/logo-source.jpg` (stacked lockup on white). `npm run brand` (part of every build) derives everything else from it:
  - `public/logo.png` (transparent, navy) and `public/logo-white.png` (knockout for navy grounds): the full stacked logo, used for schema.org and print/social.
  - `public/logo-mark*.png|webp`: the drone-and-star mark, used in the header and footer next to the wordmark, which is set in Saira Expanded to match the logo.
  - The favicons, app icons and OG images (white drone on navy).
  - For new artwork, replace `brand/logo-source.jpg` with the same layout. If the layout changes, adjust the crop boxes in `REGIONS` in `scripts/generate-brand-assets.mjs`. A vector (SVG/AI/EPS) from your designer would give sharper small sizes.
- **Colours** (sampled from the logo):
  - Navy `#02234F`, logo red `#D90519`, light ground `#F5F7FA`, mid-gray `#BCC8D8` (only on navy).
  - Buttons are white on red (5.3:1). Red text is used only on white or light grounds (5.3:1).
  - Red on navy is too low-contrast (2.9:1), so on navy, text and icons are white or mid-gray and red appears only as rules and borders. Focus rings turn white on navy.
  - The build checks these ratios and fails if red text is placed on a navy section.
- **Type:**
  - Headings: Saira Expanded 800/700, uppercase for H1/H2.
  - Buttons, eyebrows and labels: Saira 700.
  - Body: Inter.
  - The Saira files are static instances cut from the variable font by `scripts/build-fonts.py` (about 14 KB each), self-hosted in `public/fonts/` with `font-display: swap`. The heading weight is preloaded.

## 13. Project layout

```
src/
  data/site.ts          ← business facts & switches (edit this)
  data/*.ts             ← services, industries, cities, FAQ copy
  content/blog/*.md     ← blog posts
  pages/                ← routes (services/[slug], industries/[slug], drone-mapping/[city], blog/[slug], …)
  components/           ← header, footer, CTA band, form, map, FAQ, etc.
  layouts/Base.astro    ← <head>, SEO tags, JSON-LD, page shell
  lib/schema.ts         ← JSON-LD builders
  lib/quote.ts          ← form fields + validation (shared with the server)
netlify/functions/quote.mts  ← server-side form handler
scripts/                ← brand asset generator, quality checks, Lighthouse runner
brand/                  ← official logo artwork + font instances used by the asset generator
public/                 ← fonts, logo, favicons, OG images, manifest
```
