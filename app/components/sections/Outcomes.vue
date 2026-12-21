<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HugeiconsIcon } from '@hugeicons/vue'
import {
    UserCheck01Icon, Radar01Icon, Analytics01Icon, Target02Icon, Link04Icon,
    FileSearchIcon, SlidersHorizontalIcon, Globe02Icon, SecurityLockIcon, Coins01Icon,
    ArrowLeft01Icon, ArrowRight01Icon,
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

// Horizontal slider: native scroll (touch, trackpad, shift+wheel) with snap points, plus arrows.
const track = ref<HTMLElement | null>(null)
const canPrev = ref(false)
const canNext = ref(true)

const rtl = () => !!track.value && getComputedStyle(track.value).direction === 'rtl'

function update() {
    const el = track.value
    if (!el) return
    const pos = Math.abs(el.scrollLeft) // negative in RTL
    canPrev.value = pos > 4
    canNext.value = pos < el.scrollWidth - el.clientWidth - 4
}

function slide(step: 1 | -1) {
    const el = track.value
    if (!el) return
    const card = el.querySelector<HTMLElement>('.outcome-card')
    const amount = (card ? card.offsetWidth + 20 : el.clientWidth * 0.8) * step
    el.scrollBy({ left: rtl() ? -amount : amount, behavior: 'smooth' })
}

onMounted(() => {
    update()
    window.addEventListener('resize', update)
    gsap.from('.outcome-card', {
        opacity: 0,
        x: 30,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.outcomes-track', start: 'top 85%' },
    })
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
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

            <div class="max-w-6xl mx-auto">
                <div ref="track" @scroll.passive="update"
                    class="outcomes-track flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth scroll-px-4 sm:scroll-px-0 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    tabindex="0" :aria-label="OUTCOMES_HEADER.eyebrow[lang]">
                    <article v-for="item in OUTCOMES" :key="item.id"
                        class="outcome-card snap-start shrink-0 w-[85%] sm:w-[340px] lg:w-[360px] flex flex-col p-6 md:p-7 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary-500/40 transition-colors text-start">
                        <div class="w-11 h-11 rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-5">
                            <HugeiconsIcon :icon="icons[item.id]" :size="22" />
                        </div>
                        <h3 class="font-bold text-lg text-neutral-900 dark:text-white leading-snug mb-2">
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

                <div class="flex justify-center gap-3 mt-6">
                    <button type="button" @click="slide(-1)" :disabled="!canPrev" aria-label="Previous"
                        class="w-11 h-11 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 flex items-center justify-center transition hover:border-primary-500 hover:text-primary-600 disabled:opacity-35 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                        <HugeiconsIcon :icon="ArrowLeft01Icon" :size="20" class="rtl:rotate-180" />
                    </button>
                    <button type="button" @click="slide(1)" :disabled="!canNext" aria-label="Next"
                        class="w-11 h-11 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 flex items-center justify-center transition hover:border-primary-500 hover:text-primary-600 disabled:opacity-35 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                        <HugeiconsIcon :icon="ArrowRight01Icon" :size="20" class="rtl:rotate-180" />
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>
