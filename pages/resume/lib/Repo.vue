<script setup>
const props = defineProps({ repo: Object })
// how long the project has been going, from the current year
const age = new Date().getFullYear() - props.repo.since
// 12174 -> 12k, 4103 -> 4.1k, 860 -> 860
const short = (n) => (n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : n)
</script>

<template>
  <!-- github project. the whole card is the link: title darkens + shadow deepens on hover. print: a border instead of the shadow -->
  <a :href="repo.url" class="group col-left w-full max-w-[250px] gap-1 rounded-lg bg-white p-3 text-black no-underline shadow-sm transition-shadow duration-100 hover:shadow-md print:border print:border-lightest print:shadow-none">
    <!-- top row: name, stars, then its age in years pushed right -->
    <div class="flex w-full items-center gap-2">
      <h3 class="min-w-0 font-bold text-blue transition-colors duration-100 group-hover:text-navy">{{ repo.name }}</h3>
      <!-- star then count. the count shares the name's centre line; Tajawal sits high in its line, so the star is nudged up to match -->
      <span class="row-center shrink-0 gap-1 text-sm" :title="`${repo.stars} stars`">
        <svg class="size-5 -translate-y-0.5 text-yellow" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.1 1.2-6.6-4.8-4.6 6.6-.9z" /></svg>
        <span>{{ short(repo.stars) }}</span>
      </span>
      <span class="ml-auto shrink-0 text-xs" :title="`since ${repo.since}`">{{ age }} years</span>
    </div>
    <!-- bottom row: two equal, centred callouts - a number with a smaller label beside it -->
    <div class="row w-full">
      <div v-for="k in ['contributors', 'releases']" :key="k" class="flex-1 basis-0 text-center text-sm">
        {{ repo[k] }} <span class="text-xs">{{ k }}</span>
      </div>
    </div>
  </a>
</template>
