<script setup>
import config from './config.js'
import Resume from './resume.vue'
import { basics, keywords } from './data.js'
import { toJsonLd } from './lib/schema.js'
import { usePrintLinks } from './lib/printLinks.js'

const clip = false // cut the card at one page (config.paper)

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
    { property: 'og:site_name', content: new URL(basics.url).host },
    { property: 'og:locale', content: config.lang.replace('-', '_') },
    { property: 'profile:first_name', content: basics.name.split(' ')[0] },
    { property: 'profile:last_name', content: basics.name.split(' ').at(-1) },
    { property: 'profile:username', content: basics.profiles[0].username }
  ],
  link: [
    { rel: 'canonical', href: new URL('/resume/', basics.url).href },
    { rel: 'alternate', type: 'application/pdf', href: config.pdf, title: 'Resume (PDF)' },
    { rel: 'alternate', type: 'application/json', href: '/resume/resume.json', title: 'JSON Resume' }
  ],
  // schema.org ProfilePage + Person, the structured data most parsers look for
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(toJsonLd()) }]
})

// -- paper + print. all of it lives here, so resume.vue stays a plain card that can be embedded elsewhere --
const { paper, margin, pad } = config
// @page can't read css vars, so it's injected as a string (and removed when leaving the page).
// no printer margin: the card pads itself in print (see the styles below).
// the page canvas is forced white, so no sliver of it can show around the card
useHead({ style: [{ innerHTML: `@page{size:${paper.name};margin:0}@media print{html,body{background:#fff}}` }] })
const vars = { '--pad-y': pad.y, '--pad-x': pad.x, '--margin-y': margin.y, '--margin-x': margin.x, '--page-h': `${paper.height}mm` }
// screen-only links lose their href while printing
usePrintLinks()
</script>

<template>
  <!-- nav, card + footer come from the shared shell. the pdf button goes far right, mirroring the back button -->
  <Shell :home="config.home" class="page">
    <template #right="{ ghost }">
      <a
        :href="config.pdf"
        :download="config.filename"
        :class="ghost"
        class="h-9 gap-1.5 px-3 text-sm text-lighter"
        aria-label="Download resume as pdf"
        title="Download pdf"
      >
        <!-- sits on the icon's bottom edge: the padding lines its baseline up with the tip of the 14px arrow -->
        <span class="self-end pb-[9px] leading-none">pdf</span>
        <svg
          class="size-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.75"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <!-- lucide MoveDown -->
          <path d="M8 18l4 4 4-4M12 2v20" />
        </svg>
      </a>
    </template>
    <!-- the sheet: sets the card's padding + page size. h-resume is what `pnpm pdf` waits for -->
    <div class="h-resume sheet col w-full grow" :class="{ clip }" :style="vars">
      <Resume />
    </div>
  </Shell>
</template>

<style scoped>
/* on screen: cut the card at one page of content, plus its own padding */
.sheet.clip :deep(.card) {
  max-height: calc(var(--page-h) - 2 * var(--margin-y) + 2 * var(--pad-y));
  overflow: hidden;
}
@media print {
  /* only the card is printed: no nav, footer, tint or gutters */
  .page {
    min-height: 0;
    background: #fff;
  }
  /* direct children only: the resume has a <header> of its own */
  .page > :deep(header),
  .page > :deep(footer) {
    display: none;
  }
  .page > :deep(main) {
    padding: 0;
  }
  .page > :deep(main) > div {
    max-width: none;
  }
  /* the card is the sheet: flat + white, it carries the page margin as padding, and is one full page tall
     (100vh is the page height when printing), so whatever is pinned to its bottom lands at the bottom of the paper.
     1px shy, so rounding never spills a blank 2nd page */
  .sheet :deep(.card) {
    padding: var(--margin-y) var(--margin-x);
    min-height: calc(100vh - 1px);
    border-radius: 0;
    background: #fff;
    box-shadow: none;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .sheet.clip :deep(.card) {
    max-height: calc(100vh - 1px);
  }
}
</style>
