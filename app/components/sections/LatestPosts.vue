<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { BLOG_URL, blogUrl } from '~/composables/blogUrl'

type Lang = 'en' | 'fr' | 'ar'
interface LatestPost { title: string, url: string, excerpt: string, image: string | null, date: string }

const { locale } = useI18n()
const lang = computed<Lang>(() => (['en', 'fr', 'ar'].includes(locale.value) ? locale.value : 'en') as Lang)
// The blog is in English and French; Arabic visitors get the English articles.
const feedLang = computed(() => (lang.value === 'fr' ? 'fr' : 'en'))

// Read in the visitor's browser: the blog sits behind Cloudflare, which refuses requests coming
// from hosting providers (the landing's servers), but serves real browsers. The blog's proxy sends
// Access-Control-Allow-Origin on its RSS feeds for this.
const posts = ref<LatestPost[]>([])

const textOf = (el: Element | null | undefined) => el?.textContent?.trim() ?? ''

async function load() {
    try {
        const res = await fetch(`${BLOG_URL}${feedLang.value === 'fr' ? '/fr' : ''}/rss/`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const xml = new DOMParser().parseFromString(await res.text(), 'text/xml')
        posts.value = [...xml.querySelectorAll('item')].slice(0, 3).map((item) => {
            // The description is HTML: keep the text of its first paragraph.
            const html = new DOMParser().parseFromString(textOf(item.querySelector('description')), 'text/html')
            const text = textOf(html.querySelector('p') ?? html.body).replace(/\s+/g, ' ')
            return {
                title: textOf(item.querySelector('title')),
                url: textOf(item.querySelector('link')),
                excerpt: text.length > 180 ? `${text.slice(0, 177).replace(/\s+\S*$/, '')}…` : text,
                image: item.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'content')[0]?.getAttribute('url') ?? null,
                date: textOf(item.querySelector('pubDate')),
            }
        }).filter((p) => p.title && p.url.startsWith(BLOG_URL))
    } catch (error) {
        // Blog unreachable: the section stays hidden.
        console.warn('Latest blog posts unavailable:', error)
        posts.value = []
    }
}

onMounted(load)
watch(feedLang, load)

const copy = {
    eyebrow: { en: 'From the blog', fr: 'Le blog', ar: 'من المدونة' },
    title: { en: 'Latest articles', fr: 'Derniers articles', ar: 'أحدث المقالات' },
    subtitle: {
        en: 'Perspectives on fraud, risk, compliance and the future of financial infrastructures in the age of AI.',
        fr: "Regards sur la fraude, le risque, la conformité et l'avenir des infrastructures financières à l'ère de l'IA.",
        ar: 'رؤى حول الاحتيال والمخاطر والامتثال ومستقبل البنى التحتية المالية في عصر الذكاء الاصطناعي.',
    },
    read: { en: 'Read the article', fr: "Lire l'article", ar: 'اقرأ المقال' },
    all: { en: 'All articles', fr: 'Tous les articles', ar: 'جميع المقالات' },
} as const

const dateLocale = { en: 'en-GB', fr: 'fr-FR', ar: 'ar' } as const
const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(dateLocale[lang.value], { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
    <section v-if="posts.length" id="latest-posts" class="relative bg-neutral-50 dark:bg-neutral-950 py-20 md:py-28">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-12">
                <div class="max-w-2xl text-start">
                    <div class="text-xs font-bold tracking-widest uppercase text-primary-600 dark:text-primary-400 mb-4">
                        {{ copy.eyebrow[lang] }}
                    </div>
                    <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight leading-tight mb-3">
                        {{ copy.title[lang] }}
                    </h2>
                    <p class="text-neutral-500 dark:text-neutral-400 leading-relaxed">{{ copy.subtitle[lang] }}</p>
                </div>
                <a :href="blogUrl(feedLang)" target="_blank" rel="noopener"
                    class="self-start md:self-auto inline-flex items-center gap-2 border border-neutral-300 dark:border-neutral-700 hover:border-primary-500/50 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all bg-white dark:bg-neutral-900/50 whitespace-nowrap">
                    {{ copy.all[lang] }}
                    <HugeiconsIcon :icon="ArrowRight01Icon" :size="16" class="rtl:rotate-180" />
                </a>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
                <a v-for="post in posts" :key="post.url" :href="post.url" target="_blank" rel="noopener"
                    class="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500/40 hover:shadow-lg transition-all">
                    <div class="aspect-[16/9] bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                        <img v-if="post.image" :src="post.image" :alt="post.title" loading="lazy"
                            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    </div>
                    <div class="flex flex-col flex-1 p-5 md:p-6 text-start">
                        <time :datetime="post.date" class="text-xs text-neutral-500 dark:text-neutral-400 mb-2 tabular-nums">
                            {{ formatDate(post.date) }}
                        </time>
                        <h3 class="font-bold text-lg text-neutral-900 dark:text-white leading-snug mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {{ post.title }}
                        </h3>
                        <p class="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-4">{{ post.excerpt }}</p>
                        <span class="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400">
                            {{ copy.read[lang] }}
                            <HugeiconsIcon :icon="ArrowRight01Icon" :size="15" class="rtl:rotate-180 transition-transform group-hover:translate-x-0.5" />
                        </span>
                    </div>
                </a>
            </div>
        </div>
    </section>
</template>
