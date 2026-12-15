/** The blog lives on its own site (Ghost, blog.protegey.com): English at the root, French under /fr/. */
export const BLOG_URL = 'https://blog.protegey.com'

export function blogUrl(locale: string): string {
  return locale === 'fr' ? `${BLOG_URL}/fr/` : `${BLOG_URL}/`
}
