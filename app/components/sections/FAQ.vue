<script setup lang="ts">
import { computed, ref } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import { PlusSignIcon, MinusSignIcon, HelpCircleIcon } from '@hugeicons/core-free-icons'
import { FAQ_GROUPS, type FaqLang } from '~/data/faq'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const lang = computed<FaqLang>(() => (['en', 'fr', 'ar'].includes(locale.value) ? locale.value : 'en') as FaqLang)

const activeGroup = ref(FAQ_GROUPS[0]!.id)
const openKey = ref<string | null>(null)
const group = computed(() => FAQ_GROUPS.find((g) => g.id === activeGroup.value) ?? FAQ_GROUPS[0]!)

const selectGroup = (id: string) => {
    activeGroup.value = id
    openKey.value = null
}
const toggle = (key: string) => {
    openKey.value = openKey.value === key ? null : key
}

// Every question of every theme, in the page's language, as FAQPage structured data — what search
// engines and answer engines read, whichever tab happens to be open.
useHead(() => ({
    script: [
        {
            type: 'application/ld+json',
            key: 'faq-jsonld',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: FAQ_GROUPS.flatMap((g) =>
                    g.items.map((item) => ({
                        '@type': 'Question',
                        name: item.q[lang.value],
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: [...item.a, ...(item.list ?? []), ...(item.after ?? [])].map((p) => p[lang.value]).join(' '),
                        },
                    })),
                ),
            }),
        },
    ],
}))
</script>

<template>
    <section class="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-950 relative overflow-hidden">
        <!-- Background Elements -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
                <div class="absolute top-1/3 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
                <div class="absolute bottom-0 left-1/4 w-64 h-64 bg-secondary-500/5 rounded-full blur-3xl"></div>
            </div>
        </div>

        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-10 md:mb-12">
                <div
                    class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-400 text-sm font-mono tracking-wide mb-4">
                    <HugeiconsIcon :icon="HelpCircleIcon" :size="16" />
                    <span>{{ t('faq.badge') }}</span>
                </div>
                <h2 class="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">{{ t('faq.title') }}</h2>
                <p class="text-base text-neutral-500 dark:text-neutral-400">{{ t('faq.subtitle') }}</p>
            </div>

            <!-- Themes -->
            <div class="flex flex-wrap justify-center gap-2 mb-8" role="tablist" :aria-label="t('faq.title')">
                <button v-for="g in FAQ_GROUPS" :key="g.id" type="button" role="tab" :aria-selected="activeGroup === g.id"
                    :aria-controls="`faq-panel-${g.id}`" @click="selectGroup(g.id)"
                    class="px-4 py-2 rounded-full text-sm font-semibold border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    :class="activeGroup === g.id
                        ? 'bg-primary-500 border-primary-500 text-white'
                        : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:border-primary-500/40'">
                    {{ g.title[lang] }}
                    <span class="ms-1 text-xs opacity-70">{{ g.items.length }}</span>
                </button>
            </div>

            <!-- Questions of the selected theme -->
            <div :id="`faq-panel-${group.id}`" role="tabpanel" class="space-y-3">
                <div v-for="(item, index) in group.items" :key="`${group.id}-${index}`"
                    class="group border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-neutral-900 overflow-hidden transition-all duration-300 hover:border-primary-500/30"
                    :class="{ 'ring-1 ring-primary-500/30 border-primary-500/30': openKey === `${group.id}-${index}` }">
                    <button @click="toggle(`${group.id}-${index}`)"
                        class="w-full flex items-center justify-between gap-6 p-5 md:p-6 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset"
                        :aria-expanded="openKey === `${group.id}-${index}`" :aria-controls="`faq-answer-${group.id}-${index}`">
                        <span class="text-base font-bold text-neutral-900 dark:text-white group-hover:text-primary-400 transition-colors duration-200">{{ item.q[lang] }}</span>
                        <span class="flex-shrink-0 text-neutral-500 dark:text-neutral-400 transition-transform duration-300"
                            :class="{ 'text-primary-500 rotate-180': openKey === `${group.id}-${index}` }">
                            <HugeiconsIcon :icon="openKey === `${group.id}-${index}` ? MinusSignIcon : PlusSignIcon" :size="22" />
                        </span>
                    </button>

                    <!-- v-show keeps every answer in the HTML, so crawlers read it even when collapsed. -->
                    <div :id="`faq-answer-${group.id}-${index}`" v-show="openKey === `${group.id}-${index}`" class="px-5 md:px-6 pb-6 space-y-3 text-start">
                        <p v-for="(paragraph, p) in item.a" :key="p" class="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm md:text-base">
                            {{ paragraph[lang] }}
                        </p>
                        <ul v-if="item.list" class="list-disc ps-5 space-y-1 text-neutral-600 dark:text-neutral-400 text-sm md:text-base">
                            <li v-for="(entry, l) in item.list" :key="l">{{ entry[lang] }}</li>
                        </ul>
                        <p v-for="(paragraph, p) in item.after ?? []" :key="`after-${p}`" class="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm md:text-base">
                            {{ paragraph[lang] }}
                        </p>
                        <NuxtLink v-if="item.demo" :to="localePath('/contact')"
                            class="inline-flex items-center gap-2 mt-1 px-4 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold transition-colors">
                            {{ t('faq.demo_cta') }}
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
