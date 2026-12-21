import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

export default defineNuxtConfig({
  compatibilityDate: '2025-11-17',
  hooks: {
    // On Vercel, Nitro sends every page through the ISR cache and skips any "/" route rule, so the
    // root would always serve the cached (French) copy and never see the visitor's language.
    // Route "/" to the uncached function, ahead of the ISR catch-all. Added here rather than in
    // `nitro.hooks`, where it would replace the Vercel preset's own hook of the same name.
    'nitro:init'(nitro) {
      if (!nitro.options.preset.startsWith('vercel')) return
      nitro.hooks.hook('compiled', async () => {
        const file = join(nitro.options.output.dir, 'config.json')
        const config = JSON.parse(await readFile(file, 'utf8'))
        // The uncached function is /__fallback or /__nitro depending on the Nitro version; the ISR
        // routes all come after the filesystem handler.
        type Route = { src?: string, dest?: string, handle?: string }
        const routes: Route[] = config.routes ?? []
        const uncached = ['__fallback', '__nitro']
          .find(name => existsSync(join(nitro.options.output.dir, 'functions', `${name}.func`)))
        const filesystem = routes.findIndex(r => r.handle === 'filesystem')
        if (!uncached || filesystem === -1) throw new Error('Vercel routes not as expected — check the "/" language redirect')
        routes.splice(filesystem + 1, 0, { src: '^/$', dest: `/${uncached}` })
        await writeFile(file, JSON.stringify(config, null, 2))
      })
    },
  },
  site: {
    url: 'https://www.protegey.com',
    name: 'Protegey',
    titleSeparator: '|',
    defaultLocale: 'fr',
    templateTitle: '%s %separator %siteName',
  },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', 'nuxt-schema-org', '@nuxtjs/seo', '@nuxt/image'],
  // IPX's sharp-based transform pipeline hangs indefinitely on this machine (confirmed: sharp
  // loads fine standalone, but every /_ipx/* request never resolves). Serve images unprocessed
  // instead of fighting that — this is a static marketing site with pre-optimized assets anyway.
  image: {
    provider: 'none',
  },
  seo: {
    redirectToCanonicalSiteUrl: true
  },
  // @ts-expect-error routeRules is a valid top-level Nuxt config option (type definition gap in @nuxt/schema)
  routeRules: {
    // The blog moved to its own site (Ghost). Old landing blog URLs — including the former
    // Notion articles — go to the blog home in the matching language.
    '/blog': { redirect: { to: 'https://blog.protegey.com/fr/', statusCode: 301 } },
    '/blog/**': { redirect: { to: 'https://blog.protegey.com/fr/', statusCode: 301 } },
    '/en/blog': { redirect: { to: 'https://blog.protegey.com/', statusCode: 301 } },
    '/en/blog/**': { redirect: { to: 'https://blog.protegey.com/', statusCode: 301 } },
    '/ar/blog': { redirect: { to: 'https://blog.protegey.com/', statusCode: 301 } },
    '/ar/blog/**': { redirect: { to: 'https://blog.protegey.com/', statusCode: 301 } },
    // 1. Security headers on every page. No page cache (swr): each page now redirects to the
    // visitor's own language (i18n detectBrowserLanguage, redirectOn 'all'), and a cached
    // response — that redirect included — would be served to every visitor whatever their language.
    '/**': {
      headers: {
        // Clickjacking — superseded by frame-ancestors in CSP but kept for older browsers
        'X-Frame-Options': 'SAMEORIGIN',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
        // Content Security Policy
        // script-src requires 'unsafe-inline' for Nuxt SSR hydration payload scripts.
        // Notion / Resend calls are server-side only; the browser reads the blog's RSS (latest articles).
        // Vercel Analytics script is loaded from same origin via the @vercel/analytics package.
        'Content-Security-Policy': [
          "default-src 'none'",
          "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com",
          "img-src 'self' data: blob: https://blog.protegey.com https://images.squarespace-cdn.com https://www.tonyelumelufoundation.org",
          "connect-src 'self' https://vitals.vercel-insights.com https://blog.protegey.com",
          "frame-src 'none'",
          "frame-ancestors 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          "object-src 'none'",
          "upgrade-insecure-requests",
        ].join('; '),
      }
    },

    // 2. Explicitly dynamic for API
    //    (blog routes cache in-process instead — see server/utils/notionBlog.ts —
    //    since giving them their own Vercel route-rule ISR config collides with
    //    Nitro's vercel preset function bundling)
    '/api/**': { swr: false, cache: false },

    // 3. The root picks the visitor's language (cookie, then Accept-Language) and redirects to /en or
    //    /ar — a cached copy would hand everyone the first visitor's language, so never cache it.
    '/': { swr: false, cache: false },
  },
  sitemap: {
    strictNuxtContentPaths: true,
    autoI18n: false,
    exclude: ['/api/**'],
    sources: ['/api/sitemap-urls'],
  },
  robots: {
    allow: ['/'],
  },
  ogImage: {
    enabled: true,
    fonts: [
      'Inter:400',
      'Inter:700',
      'Inter:800',
    ],
  },
  linkChecker: {
    enabled: true,
    runOnBuild: true
  },
  i18n: {
    baseUrl: 'https://www.protegey.com',
    locales: [
      { code: 'en', language: 'en-US', file: 'en.json', name: 'English' },
      { code: 'fr', language: 'fr-FR', file: 'fr.json', name: 'Français' },
      { code: 'ar', language: 'ar-EG', file: 'ar.json', name: 'العربية', dir: 'rtl' }
    ],
    defaultLocale: 'fr',
    langDir: 'locales',
    strategy: 'prefix_except_default',
    compilation: {
      strictMessage: false
    },
    detectBrowserLanguage: {
      useCookie: true,
      // Renamed from 'i18n_redirected': with redirectOn 'root', opening any other page first (a
      // shared /blog or /about link) silently stored 'fr' for a year, so those visitors stayed
      // on French whatever their browser said. A new key ignores those stale cookies.
      cookieKey: 'protegey_lang',
      // Every page, not only '/': most visitors arrive on a shared deep link, not the home page.
      redirectOn: 'all',
      // Browser/OS language we don't serve (or none sent) → English, not the French default route.
      fallbackLocale: 'en'
    },
  },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  runtimeConfig: {
    notionApiKey: process.env.NOTION_API_KEY,
    notionBlogDatabaseId: process.env.NOTION_BLOG_DATABASE_ID,
    resendApiKey: process.env.RESEND_API_KEY,
    public: {
      vercelAnalyticsEnabled: process.env.VERCEL_ANALYTICS_ENABLED === 'true'
    }
  },
  app: {
    head: {
      title: "Protegey | Unified Fraud Intelligence Engine for Francophone and Northern Africa",
      htmlAttrs: {
        // lang is handled dynamically by @nuxtjs/i18n
      },
      meta: [
        { name: "author", content: "Protegey" },
        { name: "mobile-web-app-title", content: "Protegey" },
        { name: "mobile-web-app-capable", content: "yes" },
        { name: "mobile-web-app-status-bar-style", content: "black" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#0B1741" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      ],
      script: [
        {
          // Use innerHTML for inline script to satisfy types
          innerHTML:
            "(function(){try{var match=document.cookie.match(/(?:^|;)\\s*theme=([^;]*)/);var dark=match?match[1]==='dark':false;document.documentElement.classList.toggle('dark',dark);}catch(e){}})();",
          type: 'text/javascript'
        },
      ],
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
        { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
        { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/manifest.json" },
        { rel: "preconnect", href: "https://images.squarespace-cdn.com" },
        { rel: "preconnect", href: "https://www.tonyelumelufoundation.org" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
        { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700;800&display=swap" },
      ],
    },
  },
})
