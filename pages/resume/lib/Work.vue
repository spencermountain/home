<script setup>
import Year from './Year.vue'

defineProps({ jobs: Array })
const year = (iso) => iso.slice(0, 4)
// '2019 – 2024', or just '2019' when it started and ended the same year
const span = (j) => [...new Set([year(j.startDate), year(j.endDate)])].join(' – ')
</script>

<template>
  <!-- work history, newest first -->
  <ol class="col-left w-full gap-5">
    <li v-for="j in jobs" :key="j.name" class="col-left w-full">
      <div class="flex w-full items-baseline justify-between gap-2">
        <h3 class="font-bold">
          <a :href="j.url" class="text-black">{{ j.name }}</a>
        </h3>
        <Year class="shrink-0 text-sm">{{ span(j) }}</Year>
      </div>
      <p class="text-sm text-lighter">{{ j.description }}</p>
      <p class="text-sm">{{ j.summary }}</p>
    </li>
  </ol>
</template>
