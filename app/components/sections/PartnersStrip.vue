<script setup>
// Partner logos, scrolling sideways on a loop. Logos are served from /public (the CSP only allows
// images from our own origin), each on a white card so a dark wordmark (Afrikpay) stays readable
// in the dark theme. `label` adds the name next to a logo that is only a symbol (Monea).
const partners = [
    { name: 'Afrikpay', url: 'https://www.afrikpay.com', logo: '/images/partners/afrikpay.png' },
    { name: 'Monea', url: 'https://www.monea-app.com', logo: '/images/partners/monea.webp', label: 'Monea' },
    { name: 'Samir Money', url: 'https://samirmoney.com', logo: '/images/partners/samirmoney.png' },
    { name: 'CashMoov', url: 'https://cashmoov.net', logo: '/images/partners/cashmoov.svg' },
];

// One "half" of the track is the list repeated enough to be wider than a large screen; the track
// holds two identical halves and slides by exactly one half, so the loop has no visible seam.
const half = [...partners, ...partners, ...partners];
</script>

<template>
    <section aria-labelledby="partners-strip-title" class="partners-strip py-10 md:py-12 overflow-hidden">
        <p id="partners-strip-title" class="text-center text-xs font-semibold tracking-wide uppercase text-neutral-500 dark:text-neutral-400 mb-6 px-4">
            {{ $t('partners_strip.title') }}
        </p>
        <div class="partners-viewport relative w-full">
            <ul class="partners-track flex w-max items-center gap-5 md:gap-8">
                <!-- Only the first copy of each partner is announced and reachable by keyboard. -->
                <li v-for="(partner, index) in [...half, ...half]" :key="index" :class="{ 'partners-copy': index >= partners.length }" :aria-hidden="index >= partners.length ? 'true' : undefined">
                    <a :href="partner.url" target="_blank" rel="noopener noreferrer" :tabindex="index >= partners.length ? -1 : undefined" :aria-label="partner.name"
                        class="flex h-16 md:h-20 items-center gap-2.5 rounded-2xl bg-white border border-neutral-200 dark:border-neutral-700 px-6 md:px-8 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500">
                        <img :src="partner.logo" :alt="partner.name" class="h-9 md:h-11 w-auto max-w-[170px] object-contain" loading="lazy" decoding="async" />
                        <span v-if="partner.label" class="text-lg md:text-xl font-bold text-neutral-900">{{ partner.label }}</span>
                    </a>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
/* Fade the cards in and out at both edges instead of cutting them. */
.partners-viewport {
    -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

.partners-track {
    animation: partners-scroll 40s linear infinite;
}

/* Hovering or tabbing into the strip stops it, so a logo can be read and clicked. */
.partners-viewport:hover .partners-track,
.partners-viewport:focus-within .partners-track {
    animation-play-state: paused;
}

/* The track is two identical halves (plus the gap between them): sliding by half loops seamlessly. */
@keyframes partners-scroll {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(calc(-50% - 0.625rem));
    }
}

@media (min-width: 768px) {
    @keyframes partners-scroll {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(calc(-50% - 1rem));
        }
    }
}

/* RTL (Arabic): scroll the other way. */
:global([dir='rtl']) .partners-track {
    animation-direction: reverse;
}

@media (prefers-reduced-motion: reduce) {
    .partners-viewport {
        -webkit-mask-image: none;
        mask-image: none;
    }
    .partners-track {
        animation: none;
        flex-wrap: wrap;
        justify-content: center;
        width: 100%;
        padding: 0 1rem;
    }
    .partners-track .partners-copy {
        display: none;
    }
}
</style>
