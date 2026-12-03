<script setup>
import './theme.css'
import config from './config.js'
import NavBar from './lib/NavBar.vue'
import FootBar from './lib/FootBar.vue'
import Resume from './resume.vue'
import { basics, keywords } from './data/basics.js'
import { toJsonLd } from './lib/schema.js'

const clip = false // cut the card at one A4 page

// <head> metadata, for search engines, link previews, resume parsers + AI crawlers
const title = `${basics.name} - Resume`
useHead({
  title,
  htmlAttrs: { lang: config.lang },
  meta: [
    { name: 'description', content: `${basics.name} - ${basics.summary}` },
    { name: 'author', content: basics.name },
    { name: 'keywords', content: keywords.join(', ') },
    { property: 'og:type', content: 'profile' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: basics.summary },
    { property: 'og:url', content: new URL('/resume/', basics.url).href },
    { property: 'profile:first_name', content: basics.name.split(' ')[0] },
    { property: 'profile:last_name', content: basics.name.split(' ').at(-1) },
    { property: 'profile:username', content: basics.profiles[0].username }
  ],
  link: [
    { rel: 'canonical', href: new URL('/resume/', basics.url).href },
    { rel: 'alternate', type: 'application/pdf', href: config.pdf, title: 'Resume (PDF)' },
    { rel: 'alternate', type: 'application/json', href: '/resume/resume.json', title: 'JSON Resume' }
  ],
  // schema.org Person, the structured data most parsers look for
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(toJsonLd()) }]
})
// tertiary ghost button: no fill. on hover: a faint fill, the icon turns blue + grows a touch
const ghost = 'row-center size-11 shrink-0 rounded-lg text-black no-underline transition-colors duration-150 hover:bg-black/5 hover:text-blue [&>svg]:transition-transform [&>svg]:duration-150 hover:[&>svg]:scale-105'
</script>

<template>
  <!-- screen: nav + card + footer on a tinted page. print: only the card -->
  <div
    class="resume-theme col min-h-screen min-w-80 bg-background font-(family-name:--font-body) text-black print:min-h-0 print:bg-white"
  >
    <NavBar>
      <template #left>
        <a :href="config.home" :class="ghost" aria-label="Back to home" title="Back">
          <svg
            class="size-9"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>
      </template>
      <!-- middle is as wide as the card, so this sits above its right edge -->
      <template #middle>
        <a
          :href="config.pdf"
          :download="config.filename"
          :class="ghost"
          class="ml-auto"
          aria-label="Download resume as pdf"
          title="Download pdf"
        >
          <svg
            class="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 3v12m-5-5l5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" />
          </svg>
        </a>
      </template>
    </NavBar>

    <!-- the card grows to fill the space between the bars, up to 800px wide -->
    <main class="col w-full grow px-2 sm:px-4 print:p-0">
      <div class="col w-full max-w-(--size-full) grow print:max-w-none">
        <Resume :clip="clip" />
      </div>
    </main>

    <FootBar />
  </div>
</template>
