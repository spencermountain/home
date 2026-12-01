<script setup>
import config from '../config.js'

// clip: cut the card off at one printed page
defineProps({ clip: Boolean })

const { page, pageHeight, margin, pad } = config
// @page can't read css vars, so it's injected as a string (and removed when leaving the page)
useHead({ style: [{ innerHTML: `@page{size:${page};margin:${margin.y} ${margin.x}}` }] })
const vars = { '--pad-y': pad.y, '--pad-x': pad.x, '--margin-y': margin.y, '--page-h': pageHeight }
</script>

<template>
  <!-- the resume 'page'. screen: a responsive card. print: just the paper -->
  <article class="card col-left w-full grow rounded-xl bg-foreground shadow-[1px_1px_5px_rgba(0,0,0,0.1)] print:rounded-none print:bg-white print:shadow-none" :class="{ clip }" :style="vars">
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
  /* the @page margin replaces the card padding, so it repeats on every sheet */
  .card {
    padding: 0;
  }
  /* 1px shy of the printable area, so rounding never spills a blank 2nd page */
  .clip {
    max-height: calc(var(--page-h) - 2 * var(--margin-y) - 1px);
  }
}
</style>
