/**
 * Netlify Function: POST /.netlify/functions/quote
 * Server-side validation + honeypot, then forwards the lead to FORM_ENDPOINT
 * (env var) or site.form.forwardTo (Formspree, Web3Forms, etc.).
 *
 * - JSON requests (from the page's script) get JSON back.
 * - Plain form posts (JavaScript disabled) get a 303 redirect.
 */
import { site, isFilled } from '../../src/data/site.ts';
import { serviceOptions } from '../../src/data/services.ts';
import { normalize, validate, isSpam } from '../../src/lib/quote.ts';

export default async (req: Request): Promise<Response> => {
  const wantsJson = (req.headers.get('accept') || '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>, redirect?: string) =>
    wantsJson || !redirect
      ? new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
      : new Response(null, { status: 303, headers: { Location: redirect } });

  if (req.method !== 'POST') return reply(405, { message: 'Method not allowed' });

  let raw: Record<string, unknown> = {};
  const type = req.headers.get('content-type') || '';
  try {
    if (type.includes('application/json')) raw = await req.json();
    else {
      const fd = await req.formData();
      raw = Object.fromEntries(fd.entries());
      raw.services = fd.getAll('services');
    }
  } catch {
    return reply(400, { message: 'Could not read the form.' }, '/contact/?error=1');
  }

  const data = normalize(raw);
  // Bots: pretend success, store nothing.
  if (isSpam(data)) return reply(200, { ok: true }, '/thank-you/');

  const errors = validate(data, serviceOptions);
  if (Object.keys(errors).length) return reply(422, { message: 'Please fix the highlighted fields.', errors }, '/contact/?error=1');

  const endpoint = process.env.FORM_ENDPOINT || site.form.forwardTo;
  if (!isFilled(endpoint)) {
    console.error('Quote form: FORM_ENDPOINT is not configured');
    return reply(503, { message: 'The form is not connected yet. Please call or email us.' }, '/contact/?error=1');
  }

  const { company_website: _hp, ...lead } = data;
  const payload: Record<string, unknown> = {
    ...lead,
    services: lead.services.join(', '),
    _subject: `Quote request: ${lead.projectType} in ${lead.location}`,
    source: 'website quote form',
  };
  const key = process.env.WEB3FORMS_ACCESS_KEY || site.form.web3formsAccessKey;
  if (key) payload.access_key = key;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Forward failed: ${res.status}`);
  } catch (err) {
    console.error('Quote form forward error', err);
    return reply(502, { message: 'We could not send your request. Please call or email us.' }, '/contact/?error=1');
  }
  return reply(200, { ok: true }, '/thank-you/');
};
