/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  COMPANY DETAILS — the single place to edit them.
 *
 *  Every page, the footer, the contact page, the legal pages and the
 *  structured data (for search engines) read from this file.
 *  Replace each value marked TODO, then rebuild (`npm run build`).
 *
 *  Honesty rule for this site: only put facts here that are true and that you
 *  could prove if asked (e.g. a founding year, a registration number).
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const site = {
  /** Trading name shown across the site. */
  name: 'G Solutions', // TODO: confirm the brand name

  /** Full public URL of the site, no trailing slash. */
  url: 'https://www.gsolutionsinc.com',

  /** Public contact email (used for the contact page, footer and form fallback). */
  email: 'info@gsolutionsinc.com',

  /** One-line description used by search engines and link previews. */
  description:
    'Digital marketing and marketing consulting for established companies: strategy, search, paid media, social, content, lifecycle and analytics, run by one accountable team.',

  /** Physical / registered office address. Leave a line as '' to hide it. */
  address: {
    street: '1911 N Buena Vista St',
    street2: '', // optional: suite, floor
    city: 'Burbank',
    region: 'CA',
    postalCode: '91504',
    country: 'United States',
  },

  /** Registered legal entity, shown on the Company and Legal pages and in the footer. */
  legal: {
    // From the organization on the gsolutionsinc.com domain registration.
    // TODO: confirm the exact spelling against the CA Secretary of State record.
    entityName: 'GSolutions Inc',
    entityType: '', // optional e.g. "California corporation"
    jurisdiction: '', // TODO: state of incorporation once confirmed (hidden while empty)
    // Intentionally blank. US companies are not required to publish their
    // state entity number and rarely do; leave it empty to keep it off the
    // site. Never publish an EIN (federal tax ID) on a website.
    registrationLabel: 'Entity number',
    registrationNumber: '',
    taxLabel: 'VAT / Tax ID', // shown only if taxNumber is filled
    taxNumber: '', // optional
  },

  /**
   * Verifiable company facts, shown as a strip on the Company page ONLY if you
   * add some. Leave empty rather than guess. Examples of true, checkable facts:
   *   { value: '2019', label: 'Company registered' }
   *   { value: '12', label: 'Specialists on the team' }
   */
  facts: [],

  /** How quickly you commit to replying to enquiries. */
  responseTime: 'one business day',

  /**
   * Contact form delivery.
   * - Leave `endpoint` empty: the form opens the visitor's email app with the
   *   message pre-filled, addressed to `email` above. Works with no setup.
   * - Or paste a form-service endpoint (e.g. Formspree, Basin, Getform) that
   *   accepts a POST and returns JSON. Any extra hidden fields the service
   *   needs (such as an access key) go in `hiddenFields`.
   */
  contactForm: {
    endpoint: '',
    hiddenFields: {},
    budgetOptions: [
      'Under $10k / month',
      '$10k – $25k / month',
      '$25k – $50k / month',
      '$50k – $100k / month',
      '$100k+ / month',
      'Prefer to discuss',
    ],
  },

  /** Optional social profiles. Only filled ones are shown. */
  social: {
    linkedin: '',
    instagram: '',
    x: '',
  },
};

/** Formatted address lines, skipping empty parts. */
export function addressLines(a = site.address) {
  // US style: "Burbank, CA 91504"
  const regionPostal = [a.region, a.postalCode].filter(Boolean).join(' ');
  const cityLine = [a.city, regionPostal].filter(Boolean).join(', ');
  return [a.street, a.street2, cityLine, a.country].filter(Boolean);
}

/** True when a value still looks like an unfilled placeholder. */
export const isPlaceholder = (v) =>
  !v || /^\[.*\]$/.test(String(v).trim()) || /example\.com/.test(String(v));
