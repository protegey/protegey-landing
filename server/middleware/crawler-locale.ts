/**
 * Crawlers (Googlebot, link previews) send no Accept-Language. Without this, the browser-language
 * redirect (nuxt.config.ts → detectBrowserLanguage, unknown language → English) sent them from
 * every French page to its English copy, so the French pages could never be indexed. A request
 * with no Accept-Language is treated as if its language cookie already named the page's own
 * locale (on the request for the server render, and set on the response for the client-side
 * detection that runs once the page hydrates), so the page it asked for is served as is.
 */
const PREFIXED_LOCALES = ['en', 'ar'];
const DEFAULT_LOCALE = 'fr';
const COOKIE_KEY = 'protegey_lang';

export default defineEventHandler((event) => {
  if (getRequestHeader(event, 'accept-language')) return;
  const cookie = getRequestHeader(event, 'cookie') ?? '';
  if (cookie.includes(`${COOKIE_KEY}=`)) return;
  const firstSegment = event.path.split('?')[0].split('/')[1] ?? '';
  const locale = PREFIXED_LOCALES.includes(firstSegment) ? firstSegment : DEFAULT_LOCALE;
  event.node.req.headers.cookie = cookie ? `${cookie}; ${COOKIE_KEY}=${locale}` : `${COOKIE_KEY}=${locale}`;
  setCookie(event, COOKIE_KEY, locale, { path: '/', sameSite: 'lax' });
});
