<script setup>
import '~/assets/theme.css'
import config from './config.js'
import citations from './citations.js'
import Citation from './lib/Citation.vue'
import Legend from './lib/Legend.vue'

// maxHeight: any css length ('400px', '60vh'). the card stops there + the list scrolls inside it. unset: as tall as its content
// title: show the big 'Citations' heading. off when the page embedding it has a heading of its own
defineProps({ maxHeight: { type: String, default: null }, title: { type: Boolean, default: true } })

// how many papers cite each project, for the legend
const counts = Object.groupBy(citations, (c) => c.project)
Object.keys(counts).forEach((k) => (counts[k] = counts[k].length))
</script>

<template>
  <!-- the citations card, on its own (embeddable in another page). takes all the width it's given -->
  <div class="resume-theme col w-full grow font-(family-name:--font-body) text-black" :style="{ maxHeight }">
    <!-- min-h-0 lets the card shrink to the max height, rather than stretch to fit its list -->
    <Card class="min-h-0">
      <div class="flex w-full flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div class="col-left">
          <h1 v-if="title" class="mt-[5px] text-3xl font-bold text-[#347c9e]">{{ config.title }}</h1>
          <p class="font-light" :class="{ '-mt-1': title }">{{ config.intro }}</p>
        </div>
        <Legend :counts="counts" />
      </div>
      <!-- the list is a white, rounded box. the title + legend stay put: only the list scrolls (when there's a max height),
           and it gets a border then, so it reads as something that scrolls. shrink-0 keeps each row its full height -->
      <ul class="col-left mt-5 min-h-0 w-full gap-0.5 overflow-y-auto rounded-lg bg-white p-1 text-sm *:shrink-0" :class="{ 'border border-(--color-edge)': maxHeight }">
        <Citation v-for="c in citations" :key="c.href" :item="c" />
      </ul>
    </Card>
  </div>
</template>
