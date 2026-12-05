import { defineNuxtConfig } from 'nuxt/config'
import tailwindcss from '@tailwindcss/vite'

// every static page route (no :params), collected for the static build below
let pagePaths = []

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: {
    enabled: false
  },

  // the site is a client-only app, apart from /resume: its html is rendered at build time, so its <head>
  // (title, link-preview tags, JSON-LD) and text reach crawlers + link previews that don't run javascript
  ssr: true,
  routeRules: {
    '/**': { ssr: false },
    '/resume/**': { ssr: true, prerender: true }
  },

  // with ssr on, nuxt no longer seeds the static build with every page by itself - so do that here
  hooks: {
    'pages:resolved': (pages) => (pagePaths = pages.map((p) => p.path).filter((p) => !p.includes(':'))),
    'prerender:routes': ({ routes }) => pagePaths.forEach((p) => routes.add(p))
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      autoSubfolderIndex: true, // /example -> .output/public/example/index.html
      failOnError: true
    }
  },

  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },

  // only index.vue files become routes
  pages: { pattern: '**/index.vue' },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'author', content: 'Spencer Kelly' },
        { name: 'description', content: 'Spencer Kelly' },
        { name: 'keywords', content: 'spencer kelly, toronto, javascript' },
        { rel: 'manifest', href: '/manifest.json' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#0f172a' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }
      ],
      link: [{ rel: 'icon', href: '/favicon.ico' }]
    }
  },

  modules: ['@nuxt/eslint']
})