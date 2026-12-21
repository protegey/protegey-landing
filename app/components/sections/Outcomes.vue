<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HugeiconsIcon } from '@hugeicons/vue'
import {
    UserCheck01Icon, Radar01Icon, Analytics01Icon, Target02Icon, Link04Icon,
    FileSearchIcon, SlidersHorizontalIcon, Globe02Icon, SecurityLockIcon, Coins01Icon,
} from '@hugeicons/core-free-icons'
import { OUTCOMES, OUTCOMES_HEADER, type OutcomeLang } from '~/data/outcomes'

gsap.registerPlugin(ScrollTrigger)

const { locale } = useI18n()
const lang = computed<OutcomeLang>(() => (['en', 'fr', 'ar'].includes(locale.value) ? locale.value : 'en') as OutcomeLang)

const icons: Record<string, unknown> = {
    trust: UserCheck01Icon,
    detect: Radar01Icon,
    continuous: Analytics01Icon,
    precision: Target02Icon,
    intelligence: Link04Icon,
    investigations: FileSearchIcon,
    adapt: SlidersHorizontalIcon,
    scale: Globe02Icon,
    control: SecurityLockIcon,
    cost: Coins01Icon,
}

onMounted(() => {
    gsap.from('.outcome-card', {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.outcomes-grid', start: 'top 85%' },
    })
})
</script>

<template>
    <section id="outcomes" class="relative bg-neutral-50 dark:bg-neutral-950 pt-24 md:pt-28 pb-8">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-3xl mx-auto text-center mb-12 md:mb-14">
                <div class="text-xs font-bold tracking-widest uppercase text-primary-600 dark:text-primary-400 mb-5">
                    {{ OUTCOMES_HEADER.eyebrow[lang] }}
                </div>
                <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight leading-tight text-balance">
                    {{ OUTCOMES_HEADER.title[lang] }}
                </h2>
                <p class="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {{ OUTCOMES_HEADER.intro[lang] }}
                </p>
            </div>

            <div class="outcomes-grid grid md:grid-cols-2 gap-4 md:gap-5 max-w-6xl mx-auto">
                <article v-for="item in OUTCOMES" :key="item.id"
                    class="outcome-card flex gap-4 md:gap-5 p-6 md:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500/40 transition-colors">
                    <div class="flex-shrink-0 w-11 h-11 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                        <HugeiconsIcon :icon="icons[item.id]" :size="22" />
                    </div>
                    <div class="min-w-0 text-start">
                        <h3 class="font-bold text-lg text-neutral-900 dark:text-white leading-snug mb-1.5">
                            {{ item.title[lang] }}
                        </h3>
                        <p class="text-sm font-semibold text-primary-700 dark:text-primary-300 leading-relaxed mb-2">
                            {{ item.lead[lang] }}
                        </p>
                        <p class="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                            {{ item.body[lang] }}
                        </p>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>
