/**
 * Quote form definition + validation. Shared by the browser (QuoteForm.astro)
 * and the server (netlify/functions/quote.mts), so both enforce the same rules.
 * Keep this file dependency-free.
 */
export const projectTypes = [
  'Commercial',
  'Industrial / logistics',
  'Multifamily',
  'Land development',
  'Civil / infrastructure',
  'Aggregate / material yard',
  'Other',
] as const;

export const frequencies = ['One-time', 'Weekly', 'Bi-weekly', 'Monthly'] as const;

/** Honeypot field name. Real people never see or fill it. */
export const HONEYPOT = 'company_website';

export interface QuoteData {
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  acreage: string;
  projectType: string;
  services: string[];
  frequency: string;
  startDate: string;
  notes: string;
  sitePlanLink: string;
  [HONEYPOT]?: string;
}

export type QuoteErrors = Partial<Record<keyof QuoteData, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Normalise raw input (FormData entries or JSON) into QuoteData. */
export function normalize(raw: Record<string, unknown>): QuoteData {
  const str = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string).trim() : '');
  const svc = raw.services;
  const services = (Array.isArray(svc) ? svc : typeof svc === 'string' && svc ? [svc] : [])
    .map((s) => String(s).trim())
    .filter(Boolean);
  return {
    name: str('name'),
    company: str('company'),
    email: str('email'),
    phone: str('phone'),
    location: str('location'),
    acreage: str('acreage'),
    projectType: str('projectType'),
    services,
    frequency: str('frequency'),
    startDate: str('startDate'),
    notes: str('notes'),
    sitePlanLink: str('sitePlanLink'),
    [HONEYPOT]: str(HONEYPOT),
  };
}

export function validate(d: QuoteData, allowedServices: string[]): QuoteErrors {
  const e: QuoteErrors = {};
  if (d.name.length < 2) e.name = 'Enter your name.';
  else if (d.name.length > 100) e.name = 'Name is too long.';
  if (d.company.length > 120) e.company = 'Company name is too long.';
  if (!d.email) e.email = 'Enter your email address.';
  else if (!EMAIL.test(d.email) || d.email.length > 200) e.email = 'Enter a valid email address, like name@company.com.';
  const digits = d.phone.replace(/\D/g, '');
  if (!digits) e.phone = 'Enter a phone number so we can reach you.';
  else if (digits.length < 10 || digits.length > 15) e.phone = 'Enter a 10-digit phone number, like 214-555-0123.';
  if (d.location.length < 3) e.location = 'Enter the project address or city.';
  else if (d.location.length > 200) e.location = 'Project location is too long.';
  if (d.acreage) {
    const n = Number(d.acreage.replace(/,/g, ''));
    if (!Number.isFinite(n) || n <= 0 || n > 100000) e.acreage = 'Enter the approximate acreage as a number, like 25.';
  }
  if (!(projectTypes as readonly string[]).includes(d.projectType)) e.projectType = 'Choose a project type.';
  if (d.services.length === 0) e.services = 'Choose at least one service.';
  else if (d.services.some((s) => !allowedServices.includes(s))) e.services = 'Choose services from the list.';
  if (!(frequencies as readonly string[]).includes(d.frequency)) e.frequency = 'Choose one-time or a recurring schedule.';
  if (d.startDate && !/^\d{4}-\d{2}-\d{2}$/.test(d.startDate)) e.startDate = 'Enter a valid date.';
  if (d.notes.length > 3000) e.notes = 'Notes are limited to 3,000 characters.';
  if (d.sitePlanLink) {
    try {
      const u = new URL(d.sitePlanLink);
      if (!/^https?:$/.test(u.protocol)) throw new Error();
    } catch {
      e.sitePlanLink = 'Enter a full link starting with https://';
    }
  }
  return e;
}

/** True if the honeypot was filled (likely a bot). */
export const isSpam = (d: QuoteData) => Boolean(d[HONEYPOT]);
