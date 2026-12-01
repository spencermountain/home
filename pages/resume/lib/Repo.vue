<script setup>
import Year from './Year.vue'

defineProps({ repo: Object })
// 12174 -> 12k, 4103 -> 4.1k, 860 -> 860
const short = (n) => (n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : n)
</script>

<template>
  <!-- github project. the whole card is the link: title darkens + shadow deepens on hover. print: a border instead of the shadow -->
  <a :href="repo.url" class="group col-left w-full gap-1 rounded-lg bg-white p-3 text-black no-underline shadow-sm transition-shadow duration-200 hover:shadow-lg print:border print:border-lightest print:shadow-none">
    <div class="flex w-full items-center justify-between gap-2">
      <h3 class="font-bold transition-colors duration-200 group-hover:text-darkest">{{ repo.name }}</h3>
      <span class="row-center shrink-0 gap-1 text-sm" :title="`${repo.stars} stars`">
        <svg class="size-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.1 1.2-6.6-4.8-4.6 6.6-.9z" /></svg>
        {{ short(repo.stars) }}
      </span>
    </div>
    <div class="flex w-full items-baseline justify-between gap-2 text-sm">
      <span>{{ repo.contributors }} contributors</span>
      <span>since <Year>{{ repo.since }}</Year></span>
    </div>
  </a>
</template>
