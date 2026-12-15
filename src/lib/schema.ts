/**
 * JSON-LD builders. Everything is generated from src/data/site.ts.
 * Placeholder values ("[LIKE THIS]") are left out so schema never contains them.
 */
import { site, priorityCities, otherAreas, isFilled, abs } from '../data/site';

type Json = Record<string, unknown>;

export const BUSINESS_ID = abs('/#business');
export const OWNER_ID = abs('/about/#ian-black');
export const SURVEYOR_ID = abs('/about/#rpls');
export const WEBSITE_ID = abs('/#website');

const texas = { '@type': 'State', name: 'Texas' };

export const cityPlace = (name: string): Json => ({
  '@type': 'City',
  name,
  containedInPlace: texas,
});

export const allAreasServed = (): Json[] => [
  ...priorityCities.map((c) => cityPlace(c.name)),
  ...otherAreas.map(cityPlace),
];

function ownerPerson(): Json {
  return {
    '@type': 'Person',
    '@id': OWNER_ID,
    name: site.owner.name,
    jobTitle: site.owner.role,
    worksFor: { '@id': BUSINESS_ID },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'FAA Part 107 Remote Pilot Certificate',
      credentialCategory: 'certificate',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Federal Aviation Administration',
        url: 'https://www.faa.gov/',
      },
    },
  };
}

/** Surveyor Person — only once the name is filled in. Credential only once the RPLS number is filled. */
function surveyorPerson(): Json | null {
  if (!isFilled(site.surveyor.name)) return null;
  const p: Json = {
    '@type': 'Person',
    '@id': SURVEYOR_ID,
    name: site.surveyor.name,
    jobTitle: 'Registered Professional Land Surveyor',
    worksFor: { '@id': BUSINESS_ID },
  };
  if (isFilled(site.surveyor.rplsNumber)) {
    p.hasCredential = {
      '@type': 'EducationalOccupationalCredential',
      name: `Texas Registered Professional Land Surveyor No. ${site.surveyor.rplsNumber}`,
      credentialCategory: 'license',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Texas Board of Professional Engineers and Land Surveyors',
        url: 'https://pels.texas.gov/',
      },
    };
  }
  return p;
}

/** Site-wide Organization + ProfessionalService node, plus WebSite. */
export function businessGraph(): Json[] {
  const sameAs = Object.values(site.social).filter((v) => isFilled(v));
  const surveyor = surveyorPerson();
  const biz: Json = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': BUSINESS_ID,
    name: site.name,
    url: abs('/'),
    logo: abs('/logo.png'),
    image: abs('/og/default.png'),
    description: site.description,
    founder: { '@id': OWNER_ID },
    employee: [{ '@id': OWNER_ID }, ...(surveyor ? [{ '@id': SURVEYOR_ID }] : [])],
    areaServed: allAreasServed(),
    knowsAbout: [
      'Drone mapping',
      'Orthomosaic mapping',
      'Stockpile volume measurement',
      'Cut and fill analysis',
      'Construction progress monitoring',
      '3D site models',
      ...(site.surveyingEnabled ? ['Topographic surveying'] : []),
    ],
  };
  if (isFilled(site.phone.e164)) biz.telephone = site.phone.e164;
  if (isFilled(site.email)) biz.email = site.email;
  if (site.openingHours) {
    biz.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: site.openingHours.days,
      opens: site.openingHours.opens,
      closes: site.openingHours.closes,
    };
  }
  if (sameAs.length) biz.sameAs = sameAs;
  if (isFilled(site.address)) biz.address = site.address;
  if (site.surveyingEnabled && isFilled(site.surveyor.firmRegistrationNumber)) {
    biz.hasCredential = {
      '@type': 'EducationalOccupationalCredential',
      name: `TBPELS Surveying Firm Registration No. ${site.surveyor.firmRegistrationNumber}`,
      credentialCategory: 'license',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Texas Board of Professional Engineers and Land Surveyors',
      },
    };
  }

  return [
    biz,
    ownerPerson(),
    ...(surveyor ? [surveyor] : []),
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: abs('/'),
      name: site.name,
      publisher: { '@id': BUSINESS_ID },
      inLanguage: 'en-US',
    },
  ];
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areas?: Json[];
}): Json {
  return {
    '@type': 'Service',
    '@id': abs(opts.path) + '#service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: opts.areas ?? allAreasServed(),
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    '@type': 'FAQPage',
    // Questions whose answers still contain a [PLACEHOLDER] are left out of schema.
    mainEntity: items.filter((f) => !/\[[^\]]*\]/.test(stripHtml(f.a))).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.a) },
    })),
  };
}

export function blogPostingSchema(p: {
  title: string;
  description: string;
  path: string;
  datePublished: Date;
  dateModified?: Date;
  image: string;
}): Json {
  return {
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    url: abs(p.path),
    mainEntityOfPage: abs(p.path),
    datePublished: p.datePublished.toISOString().slice(0, 10),
    dateModified: (p.dateModified ?? p.datePublished).toISOString().slice(0, 10),
    image: abs(p.image),
    author: { '@id': OWNER_ID, '@type': 'Person', name: site.owner.name, url: abs('/about/') },
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
