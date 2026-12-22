<script setup lang="ts">
import { computed } from 'vue'
import { HugeiconsIcon } from '@hugeicons/vue'
import {
    UserCheck01Icon, Radar01Icon, Analytics01Icon, Target02Icon, Link04Icon,
    FileSearchIcon, SlidersHorizontalIcon, Globe02Icon, SecurityLockIcon, Coins01Icon,
} from '@hugeicons/core-free-icons'
import { OUTCOMES, OUTCOMES_HEADER, type OutcomeLang } from '~/data/outcomes'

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

</script>

<template>
    <section id="outcomes" class="relative bg-neutral-50 dark:bg-neutral-950 pt-16 md:pt-20 pb-16 overflow-hidden">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl mx-auto text-center mb-12 md:mb-14">
                <h2 class="text-4xl md:text-6xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-none mb-5">
                    {{ OUTCOMES_HEADER.title[lang] }}
                </h2>
                <p class="text-xl md:text-2xl font-semibold text-neutral-700 dark:text-neutral-200 leading-snug mb-4 text-balance">
                    {{ OUTCOMES_HEADER.subtitle[lang] }}
                </p>
                <p class="text-lg md:text-xl font-bold text-primary-600 dark:text-primary-400 text-balance">
                    {{ OUTCOMES_HEADER.tagline[lang] }}
                </p>
            </div>
        </div>

        <!-- Endless strip across the full width: two identical copies of the cards slide by one copy's
             width, so the loop has no seam. Paused on hover; static and scrollable with reduced motion. -->
        <div class="outcomes-marquee group overflow-hidden" :aria-label="OUTCOMES_HEADER.title[lang]" role="region">
            <div class="outcomes-marquee-track flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
                <div v-for="copy in 2" :key="copy" class="flex gap-5 pe-5" :aria-hidden="copy === 2 ? 'true' : undefined">
                <article v-for="item in OUTCOMES" :key="`${copy}-${item.id}`"
                    class="outcome-card shrink-0 w-[300px] sm:w-[340px] lg:w-[360px] flex flex-col p-6 md:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500/40 transition-colors text-start">
                    <div class="w-11 h-11 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-5">
                        <HugeiconsIcon :icon="icons[item.id]" :size="22" />
                    </div>
                    <h3 class="font-extrabold text-xl text-neutral-900 dark:text-white leading-snug mb-2">
                        {{ item.title[lang] }}
                    </h3>
                    <p class="text-sm font-semibold text-primary-700 dark:text-primary-300 leading-relaxed mb-3">
                        {{ item.lead[lang] }}
                    </p>
                    <p class="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                        {{ item.body[lang] }}
                    </p>
                </article>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.outcomes-marquee-track {
    animation: outcomes-marquee 80s linear infinite;
}
[dir='rtl'] .outcomes-marquee-track {
    animation-name: outcomes-marquee-rtl;
}
@keyframes outcomes-marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
}
@keyframes outcomes-marquee-rtl {
    from { transform: translateX(0); }
    to { transform: translateX(50%); }
}
@media (prefers-reduced-motion: reduce) {
    .outcomes-marquee { overflow-x: auto; }
    .outcomes-marquee-track { animation: none; }
}
</style>
