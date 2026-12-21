// The latest articles of the blog (Ghost, blog.protegey.com), read from its public RSS feed:
// English at /rss/, French at /fr/rss/. Cached for 15 minutes so the landing never waits on the
// blog; if the blog is unreachable the landing simply hides the section.

const BLOG = 'https://blog.protegey.com'

export interface LatestPost {
  title: string
  url: string
  excerpt: string
  image: string | null
  date: string
}

const entities = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')

const decode = (s: string) => entities(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1'))

const tag = (item: string, name: string) => {
  const m = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))
  return m ? decode(m[1]!).trim() : ''
}

function excerptOf(html: string): string {
  const first = html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? html
  const text = entities(first.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
  return text.length > 180 ? `${text.slice(0, 177).replace(/\s+\S*$/, '')}…` : text
}

export default defineCachedEventHandler(
  async (event): Promise<{ posts: LatestPost[] }> => {
    const lang = getQuery(event).lang === 'fr' ? 'fr' : 'en'
    try {
      const xml = await $fetch<string>(`${BLOG}${lang === 'fr' ? '/fr' : ''}/rss/`, {
        responseType: 'text',
        timeout: 5000,
      })
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]!)
      const posts = items.slice(0, 3).map((item) => ({
        title: tag(item, 'title'),
        url: tag(item, 'link'),
        excerpt: excerptOf(tag(item, 'description')),
        image: item.match(/<media:content[^>]*url="([^"]+)"/)?.[1] ?? null,
        date: new Date(tag(item, 'pubDate')).toISOString(),
      }))
      return { posts: posts.filter((p) => p.title && p.url.startsWith(BLOG)) }
    } catch (error: any) {
      console.error('Failed to load the latest blog posts:', error?.message || error)
      return { posts: [] }
    }
  },
  { maxAge: 900, swr: true, getKey: (event) => `latest-${getQuery(event).lang === 'fr' ? 'fr' : 'en'}` },
)
