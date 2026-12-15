/**
 * ============================================================================
 *  LONE STAR AERIAL MAPPING — SITE SETTINGS
 * ============================================================================
 *  Edit business facts here and only here. Every page, meta tag, footer,
 *  form, and JSON-LD schema block reads from this file.
 *
 *  Anything written like "[THIS]" is a PLACEHOLDER. Replace the whole value,
 *  brackets included. While a value is still a placeholder:
 *    - it shows on the page in brackets so you can spot it, and
 *    - it is left OUT of structured data (schema) so Google never sees it.
 *
 *  See README.md → "Placeholders" for the full list.
 * ============================================================================
 */

/** True when a value has not been filled in yet (empty or still "[LIKE THIS]"). */
export const isPlaceholder = (v: string | undefined | null): boolean =>
  !v || /^\s*\[.*\]\s*$/.test(v) || v.includes('[');

/** True when a value has been filled in by the owner. */
export const isFilled = (v: string | undefined | null): v is string => !isPlaceholder(v);

export const site = {
  // --------------------------------------------------------------------------
  // SURVEYING SWITCH (Texas Occupations Code ch. 1071 / TBPELS)
  // --------------------------------------------------------------------------
  // Leave this FALSE until the company is registered with TBPELS as a
  // surveying firm AND `surveyor.firmRegistrationNumber` below is filled in.
  //   false → mapping-only wording, no survey service pages, mapping disclaimer
  //           in the footer, no survey offers in schema.
  //   true  → Drone Topographic Survey page, survey wording, survey schema and
  //           the TBPELS firm-registration statement in every footer.
  surveyingEnabled: false,

  /**
   * Home-page hero headline to test.
   *   'a' → "Drone Mapping for DFW Construction Sites"
   *   'b' → "Drone Mapping & Surveying for DFW Construction" (only used when
   *         surveyingEnabled is true, because it offers surveying).
   */
  homeHeroVariant: 'a' as 'a' | 'b',

  // --------------------------------------------------------------------------
  // BUSINESS
  // --------------------------------------------------------------------------
  name: 'Lone Star Aerial Mapping',
  shortName: 'Lone Star Aerial',
  /** Full production URL, no trailing slash. The business name stays "Lone Star Aerial Mapping". */
  url: 'https://lonestaraerialmapping.com',
  tagline: 'Drone mapping for DFW construction',
  description:
    'Drone mapping for construction across Dallas–Fort Worth: orthomosaic maps, stockpile volumes, cut/fill tracking, progress monitoring and 3D site models.',

  phone: {
    /** How the number is shown on the page, e.g. "(214) 555-0123". */
    display: '(817) 403-9916',
    /** Same number in E.164 for tel: links, e.g. "+12145550123". */
    e164: '+18174039916',
  },
  email: 'ian@lonestaraerialmapping.com',
  /** Office hours shown on the Contact page. */
  hours: 'Monday–Saturday, 9:00 am – 5:00 pm',
  /** Same hours for Google (schema.org openingHoursSpecification). */
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '17:00' },
  /** Typical turnaround after the flight, e.g. "2–3". Used as "Data in X business days". */
  turnaroundDays: '2–3',
  /** Accuracy statement, e.g. "±0.10 ft vertical RMSE on checkpoints". Only shown once filled. */
  accuracySpec: '[ACCURACY SPEC]',

  /** Equipment — only shown on the site once filled in. */
  equipment: {
    drone: '[DRONE MODEL]',
    software: '[PROCESSING SOFTWARE, e.g. DroneDeploy / Pix4D]',
  },

  /**
   * Package prices for /pricing/. Prices are hidden while showPrices is false: the page shows
   * the packages with "Quoted per site" instead. To publish prices, fill each [PRICE] and set
   * showPrices: true.
   */
  pricing: {
    showPrices: false,
    singleSiteMap: '[PRICE]',
    volumeReport: '[PRICE]',
    progressBiweekly: '[PRICE]',
    progressWeekly: '[PRICE]',
    progressMinimumTerm: '[MINIMUM TERM, e.g. 3 months]',
  },

  /** Optional street address. Leave empty: this is a service-area business. */
  address: '',
  region: 'Dallas–Fort Worth, Texas',

  // --------------------------------------------------------------------------
  // PEOPLE & CREDENTIALS
  // --------------------------------------------------------------------------
  owner: {
    name: 'Ian Black',
    role: 'Owner & FAA Part 107 Remote Pilot',
    credential: 'FAA Part 107 certified remote pilot',
    bio: 'Ian grew up around land surveying: his dad, Michael Black, owns Trinity Land Surveying LLC. He has loved surveying and drones for as long as he can remember, and Lone Star Aerial Mapping brings the two together. Ian is a Christian, and his faith shapes how he runs the business: honest numbers, fair quotes, and treating every client and crew with respect.',
  },
  /** Faith statement used on the home and About pages and in the footer. */
  faith: {
    verse: 'Whatever you do, work at it with all your heart, as working for the Lord.',
    verseRef: 'Colossians 3:23 (NIV)',
    measureVerse: 'The Lord detests dishonest scales, but accurate weights find favor with him.',
    measureRef: 'Proverbs 11:1 (NIV)',
  },
  /**
   * The surveyor is NOT an owner or employee of Lone Star Aerial Mapping. Ian is partnered with
   * Trinity Land Surveying LLC, a separate company owned by Michael Black, RPLS.
   */
  surveyor: {
    name: 'Michael Black',
    firm: 'Trinity Land Surveying LLC',
    role: 'Texas Registered Professional Land Surveyor (RPLS)',
    /** RPLS license number. Leave '' to keep it off the website (it is still public on the TBPELS roster). */
    rplsNumber: '',
    /** TBPELS Surveying Firm Registration No. Required before surveyingEnabled = true. */
    firmRegistrationNumber: '[FIRM NUMBER]',
    bio: 'Michael Black is a licensed Texas Registered Professional Land Surveyor and the owner of Trinity Land Surveying LLC. Lone Star Aerial Mapping is partnered with Trinity Land Surveying, so our mapping is planned with a surveyor’s perspective on ground control, accuracy checks and what the numbers can and cannot be used for.',
  },
  insurance: {
    /**
     * Set to true once the policy is bound. While false, the site makes NO insurance claim
     * ("Fully insured", COI on request) anywhere — saying it before the policy exists would be untrue.
     */
    active: false,
    summary: 'Fully insured. Certificate of insurance available on request.',
    coverage: '[GENERAL LIABILITY / DRONE LIABILITY / PROFESSIONAL LIABILITY — fill in]',
  },
  /** TBPELS website (license lookup is linked from its home page). */
  tbpelsLookupUrl: 'https://pels.texas.gov/', // [VERIFY] swap for the direct RPLS roster-search link if you prefer

  // --------------------------------------------------------------------------
  // SOCIAL PROFILES (used for schema `sameAs` and the footer). Leave '' to hide.
  // --------------------------------------------------------------------------
  social: {
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: '',
    googleBusinessProfile: '',
  },

  // --------------------------------------------------------------------------
  // QUOTE FORM
  // --------------------------------------------------------------------------
  form: {
    /**
     * Where the browser posts the form. Default is the Netlify Function in
     * netlify/functions/quote.mts, which re-validates server-side, checks the
     * honeypot and forwards the lead to `forwardTo`.
     */
    action: '/.netlify/functions/quote',
    /**
     * [FORM ENDPOINT] — where leads are delivered, e.g. a Formspree
     * ("https://formspree.io/f/abcd1234") or Web3Forms endpoint. Can also be
     * set with the FORM_ENDPOINT environment variable in Netlify.
     */
    forwardTo: '[FORM ENDPOINT]',
    /**
     * Leave ''. Set WEB3FORMS_ACCESS_KEY in Netlify (Project configuration → Environment
     * variables) instead: when present at build time, the form posts straight to Web3Forms.
     */
    web3formsAccessKey: '',
  },

  // --------------------------------------------------------------------------
  // ANALYTICS (off until an ID is set)
  // --------------------------------------------------------------------------
  analytics: {
    /** 'none' | 'plausible' | 'ga4' */
    provider: 'none' as 'none' | 'plausible' | 'ga4',
    /** Plausible: your site domain as registered in Plausible. */
    plausibleDomain: '',
    /** GA4: measurement ID like "G-XXXXXXXXXX". */
    ga4Id: '',
    /** Google Search Console HTML-tag verification code (content="..."). */
    googleSiteVerification: '',
    /** Bing Webmaster Tools verification code. */
    bingSiteVerification: '',
  },
} as const;

// ----------------------------------------------------------------------------
// SERVICE AREA
// ----------------------------------------------------------------------------
export interface CityRef {
  slug: string;
  name: string;
  /** Shown in lists and schema. */
  county: string;
}

/** City pages that exist at /drone-mapping/[slug]/. Content lives in src/data/cities.ts. */
export const priorityCities: CityRef[] = [
  { slug: 'dallas', name: 'Dallas', county: 'Dallas County' },
  { slug: 'fort-worth', name: 'Fort Worth', county: 'Tarrant County' },
  { slug: 'northlake', name: 'Northlake', county: 'Denton County' },
  { slug: 'denton', name: 'Denton', county: 'Denton County' },
  { slug: 'frisco', name: 'Frisco', county: 'Collin & Denton Counties' },
  { slug: 'mckinney', name: 'McKinney', county: 'Collin County' },
  { slug: 'plano', name: 'Plano', county: 'Collin County' },
  { slug: 'arlington', name: 'Arlington', county: 'Tarrant County' },
  { slug: 'irving', name: 'Irving', county: 'Dallas County' },
  { slug: 'prosper', name: 'Prosper', county: 'Collin & Denton Counties' },
];

/** Other places served (listed, no dedicated page). Used in schema areaServed too. */
export const otherAreas: string[] = [
  'Celina',
  'Justin',
  'Roanoke',
  'Keller',
  'Haslet',
  'Little Elm',
  'Allen',
  'Lewisville',
  'Grand Prairie',
  'Mansfield',
  'Garland',
  'Mesquite',
  'Grapevine',
  'Southlake',
  'Rockwall',
  'Midlothian',
];

// ----------------------------------------------------------------------------
// NAVIGATION
// ----------------------------------------------------------------------------
export const mainNav = [
  { label: 'Services', href: '/services/' },
  { label: 'Monthly Plans', href: '/pricing/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Service Area', href: '/service-area/' },
  { label: 'How It Works', href: '/how-it-works/' },
  { label: 'About', href: '/about/' },
] as const;

// ----------------------------------------------------------------------------
// DERIVED HELPERS (no need to edit)
// ----------------------------------------------------------------------------
export const telHref = isFilled(site.phone.e164) ? `tel:${site.phone.e164}` : '/contact/';
export const mailHref = isFilled(site.email) ? `mailto:${site.email}` : '/contact/';
export const turnaroundText = `Data in ${site.turnaroundDays} business days`;
export const surveyorDisplay = `${site.surveyor.name}, RPLS`;
/** RPLS number if the owner chose to show it, otherwise ''. */
export const rplsNo = isFilled(site.surveyor.rplsNumber) ? site.surveyor.rplsNumber : '';

export const disclaimers = {
  mappingOnly:
    'Mapping, volume and progress deliverables are aerial data products, not land surveys, unless issued as a signed and sealed survey by a Registered Professional Land Surveyor.',
  firmStatement: `${site.name} — TBPELS Surveying Firm Registration No. ${site.surveyor.firmRegistrationNumber}. Surveying services are performed under the responsible charge of ${site.surveyor.name}, RPLS${rplsNo ? ` No. ${rplsNo}` : ''}.`,
};

/** Absolute URL for a site path. */
export const abs = (path: string) => new URL(path, site.url + '/').toString();
