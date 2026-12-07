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

// the papers grouped by year, newest year first: [{ year, items }]
const groups = Object.entries(Object.groupBy(citations, (c) => c.year))
  .map(([year, items]) => ({ year, items }))
  .sort((a, b) => b.year - a.year)
</script>

<template>
  <!-- the citations card, on its own (embeddable in another page). takes all the width it's given -->
  <div class="resume-theme col w-full grow font-(family-name:--font-body) text-black" :style="{ maxHeight }">
    <!-- min-h-0 lets the card shrink to the max height, rather than stretch to fit its list -->
    <Card class="min-h-0">
      <div class="flex w-full flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <!-- <div class="col-left"> -->
        <!-- <h1 v-if="title" class="mt-[5px] text-3xl font-bold text-[#347c9e]">{{ config.title }}</h1> -->
        <!-- <p class="font-light" :class="{ '-mt-1': title }">{{ config.intro }}</p> -->
        <!-- </div> -->
        <Legend :counts="counts" />
      </div>
      <!-- @container: the list goes to two columns when this is wide enough -->
      <div class="@container col mt-5 min-h-0 w-full">
        <!-- the list is a rounded box in the card's own colour, centred. one column: just wide enough for a row (500px) + its padding.
             640px+ of room: the full width, in two columns.
             the title + legend stay put: only the list scrolls (when there's a max height), and it gets a border then, so it reads as something that scrolls -->
        <div
          class="min-h-0 w-full max-w-[510px] overflow-y-auto rounded-lg bg-foreground p-1 text-sm @[640px]:max-w-none"
          :class="{ 'border border-(--color-edge)': maxHeight }"
        >
          <!-- one block per year, newest first: a small year label, then that year's papers.
               640px+: the papers sit two to a row, each exactly half the width, so every block lines up like a table -->
          <section v-for="g in groups" :key="g.year" class="mb-2">
            <h2 class="px-3 pt-1 text-xs font-bold text-lighter pt-5">{{ g.year }}</h2>
            <ul class="flex flex-wrap">
              <Citation v-for="c in g.items" :key="c.href" :item="c" class="w-full @[640px]:w-1/2" />
            </ul>
          </section>
        </div>
      </div>
    </Card>
  </div>
</template>
