<script setup>
import { computed } from 'vue'
import Year from './Year.vue'
import { colorAt } from '../data/palette.js'
import config from '../config.js'

// active: name of the job to highlight (hovered here or in the work list)
const props = defineProps({ jobs: Array, active: String })
// hover: the name of the job under the mouse, or null. lets the work list light up the same job
defineEmits(['hover'])

// '2019-07' -> 2019.5
const num = (iso) => +iso.slice(0, 4) + (iso.slice(5, 7) - 1) / 12
const start = computed(() => Math.min(...props.jobs.map((j) => num(j.startDate))))
const end = computed(() => Math.max(...props.jobs.map((j) => num(j.endDate))))
const pct = (n) => (100 * n) / (end.value - start.value)
// one bar per job, in its list colour. where two jobs overlap, the one that started later sits on top
const bars = computed(() =>
  props.jobs
    .map((j, i) => ({ name: j.name, color: colorAt(i), from: num(j.startDate), to: num(j.endDate) }))
    .sort((a, b) => a.from - b.from)
)
</script>

<template>
  <!-- one-line timeline of the work history -->
  <figure class="col w-full gap-1" aria-label="Work history timeline">
    <!-- the track colour shows through wherever there was no job -->
    <div class="relative h-2 w-full">
      <div class="absolute inset-0 rounded-full bg-[#ececec]" />
      <!-- the active bar grows 2px above + below the rest, with its name above it in the same colour -->
      <div
        v-for="(b, i) in bars"
        :key="b.name"
        :aria-label="b.name"
        class="absolute transition-all duration-75"
        :class="[b.name === active ? '-inset-y-0.5 z-10 rounded-xs' : 'inset-y-0', { 'rounded-l-full': !i, 'rounded-r-full': b.to === end }]"
        :style="{ left: pct(b.from - start) + '%', width: pct(b.to - b.from) + '%', background: b.color }"
        @mouseenter="$emit('hover', b.name)"
        @mouseleave="$emit('hover', null)"
      >
        <span v-if="b.name === active" class="absolute bottom-full left-0 mb-0.5 text-xs leading-none whitespace-nowrap" :style="{ color: b.color }">{{ b.name }}</span>
      </div>
    </div>
    <!-- first + last year under each end, with any marks from config centred on their date -->
    <div class="row-spread relative w-full text-xs">
      <Year>{{ Math.floor(start) }}</Year>
      <Year v-for="m in config.marks" :key="m.label" class="absolute -translate-x-1/2 whitespace-nowrap" :style="{ left: pct(num(m.date) - start) + '%' }">{{ m.label }}</Year>
      <Year>{{ Math.floor(end) }}</Year>
    </div>
  </figure>
</template>
