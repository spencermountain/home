<script setup>
import config from '../config.js'

// clip: cut the card off at one printed page
defineProps({ clip: Boolean })

const { page, pageHeight, margin, pad } = config
// @page can't read css vars, so it's injected as a string (and removed when leaving the page).
// no printer margin: the card pads itself in print (see below).
// the page canvas is forced white, so no sliver of it can show around the card
useHead({ style: [{ innerHTML: `@page{size:${page};margin:0}@media print{html,body{background:#fff}}` }] })
const vars = { '--pad-y': pad.y, '--pad-x': pad.x, '--margin-y': margin.y, '--margin-x': margin.x, '--page-h': pageHeight }
</script>

<template>
  <!-- the resume 'page'. screen: a responsive card. print: just the paper -->
  <article class="card h-resume col-left w-full grow rounded-xl bg-foreground shadow-[1px_1px_5px_rgba(0,0,0,0.1)] print:rounded-none print:bg-white print:shadow-none" :class="{ clip }" :style="vars">
    <slot />
  </article>
</template>

<style scoped>
.card {
  box-sizing: border-box;
  padding: var(--pad-y) var(--pad-x);
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
/* on screen: one page of content, plus the card's own padding */
.clip {
  max-height: calc(var(--page-h) - 2 * var(--margin-y) + 2 * var(--pad-y));
  overflow: hidden;
}
@media print {
  /* the card is the sheet: it carries the page margin as padding, and is one full page tall
     (100vh is the page height when printing), so whatever is pinned to its bottom lands at the bottom of the paper.
     1px shy, so rounding never spills a blank 2nd page */
  .card {
    padding: var(--margin-y) var(--margin-x);
    min-height: calc(100vh - 1px);
  }
  .clip {
    max-height: calc(100vh - 1px);
  }
}
</style>
