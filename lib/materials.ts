// What a student needs for the Shibori Masterclass (the same list as the /gift page's "Want something
// to put under the tree?", under $30 in total), with Amazon links for the buyer's country.
// Used on /materials and the gift thank-you page.
// Amazon doesn't allow affiliate links inside emails, so emails link to /materials instead.

export type Material = { name: string; note: string; query: string };

export const MATERIALS: Material[] = [
  { name: 'Indigo dye kit', note: 'A pre-reduced kit, ready to use', query: 'pre-reduced indigo dye kit shibori' },
  { name: 'Plastic bucket', note: 'For the dye bath', query: 'plastic bucket with lid 5 gallon' },
  { name: 'Rubber bands or string', note: 'To fold and bind the fabric', query: 'rubber bands and cotton string for tie dye' },
  { name: 'Rubber gloves', note: 'To keep the indigo off your hands', query: 'long rubber gloves for dyeing' },
  { name: 'Plain white cotton fabric', note: 'Cotton takes the dye best', query: 'plain white 100% cotton fabric' },
];

// Amazon store per buyer country (Vercel's x-vercel-ip-country); everyone else gets amazon.com.
const DOMAINS: Record<string, string> = {
  US: 'amazon.com', GB: 'amazon.co.uk', IE: 'amazon.co.uk', DE: 'amazon.de', AT: 'amazon.de', CH: 'amazon.de',
  FR: 'amazon.fr', BE: 'amazon.fr', IT: 'amazon.it', ES: 'amazon.es', NL: 'amazon.nl', CA: 'amazon.ca',
  AU: 'amazon.com.au', NZ: 'amazon.com.au', SE: 'amazon.se', PL: 'amazon.pl', JP: 'amazon.co.jp',
};

// Amazon Associates tracking ID per store. Empty = plain link (no affiliate tag yet).
// TODO(owner): fill in the Associates tags, e.g. 'amazon.com': 'shiboriclass-20'.
const TAGS: Record<string, string> = {};

export function amazonDomain(country?: string | null) {
  return DOMAINS[(country ?? '').toUpperCase()] ?? 'amazon.com';
}

export function amazonUrl(query: string, country?: string | null) {
  const domain = amazonDomain(country);
  const tag = TAGS[domain];
  return `https://www.${domain}/s?k=${encodeURIComponent(query)}${tag ? `&tag=${encodeURIComponent(tag)}` : ''}`;
}

export function hasAffiliateTag(country?: string | null) {
  return !!TAGS[amazonDomain(country)];
}
