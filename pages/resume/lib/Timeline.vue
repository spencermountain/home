<script setup>
import { computed } from 'vue'
import Year from './Year.vue'
import { colorAt } from '../data.js'
import config from '../config.js'

// tech: names listed between the two years
// on: names of the jobs to highlight (hovered here, in the work list, or linked to whatever is hovered)
const props = defineProps({ jobs: Array, on: { type: Array, default: () => [] }, tech: Array })
// with exactly one highlighted, it also gets its name above + its start year below
const solo = computed(() => props.on.length === 1)
// hover: the name of the job under the mouse, or null. lets the work list light up the same job
defineEmits(['hover'])

// '2019-07' -> 2019.5
const num = (iso) => +iso.slice(0, 4) + (iso.slice(5, 7) - 1) / 12
const start = computed(() => Math.min(...props.jobs.map((j) => num(j.startDate))))
const end = computed(() => Math.max(...props.jobs.map((j) => num(j.endDate))))
// right padding of the tech list: 20px on a full-width (800px) card, shrinking steadily to nothing by the time the list needs the whole line (~430px)
const techPad = 'max(0px, (100%) * 0.062)'
const heart = '\u2665\uFE0E' // text-style heart before the tech list: things i like using
const pct = (n) => (100 * n) / (end.value - start.value)
// one bar per job, in its list colour. where two jobs overlap, the one that started later sits on top
const bars = computed(() =>
  props.jobs
    .map((j, i) => ({
      name: j.name,
      url: j.url,
      year: j.startDate.slice(0, 4),
      color: colorAt(i),
      from: num(j.startDate),
      to: num(j.endDate)
    }))
    .sort((a, b) => a.from - b.from)
)
</script>

<template>
  <!-- one-line timeline of the work history -->
  <figure class="col w-full gap-1" aria-label="Work history timeline">
    <!-- the track colour shows through wherever there was no job -->
    <div class="relative h-2 w-full">
      <div class="absolute inset-0 rounded-full bg-[#ececec]" />
      <!-- each bar links to its workplace (on screen only - see printLinks.js). a highlighted bar grows 2px above + below the rest, while the others fade.
           when it's the only one, it also gets its name above it in the same colour + its start year below it, at its left end -->
      <a
        v-for="(b, i) in bars"
        :key="b.name"
        :href="b.url"
        target="_blank"
        rel="noopener"
        data-screen-link
        :aria-label="b.name"
        class="absolute no-underline transition-all duration-75"
        :class="[
          on.includes(b.name) ? '-inset-y-0.5 z-10 rounded-xs' : 'inset-y-0',
          on.length && !on.includes(b.name) ? 'opacity-40' : '',
          { 'rounded-l-full': !i, 'rounded-r-full': b.to === end }
        ]"
        :style="{ left: pct(b.from - start) + '%', width: pct(b.to - b.from) + '%', background: b.color }"
        @mouseenter="$emit('hover', b.name)"
        @focus="$emit('hover', b.name)"
        @mouseleave="$emit('hover', null)"
        @blur="$emit('hover', null)"
      >
        <span
          v-if="solo && on[0] === b.name"
          class="absolute bottom-full left-0 mb-0.5 text-xs leading-none whitespace-nowrap"
          :style="{ color: b.color }"
          >{{ b.name }}</span
        >
        <!-- sits on the same line as the first + last year, which hide to make way for it -->
        <Year v-if="solo && on[0] === b.name" class="absolute top-full left-0 mt-0.5 text-xs whitespace-nowrap">{{
          b.year
        }}</Year>
      </a>
    </div>
    <!-- first + last year tucked under each end (hidden while a single bar is showing its own start year), with any marks from config centred on their date -->
    <div class="row-spread relative w-full text-xs">
      <Year class="transition-opacity duration-75" :class="{ 'opacity-0': solo }">{{ Math.floor(start) }}</Year>
      <Year
        v-for="m in config.marks"
        :key="m.label"
        class="absolute -translate-x-1/2 whitespace-nowrap"
        :style="{ left: pct(num(m.date) - start) + '%' }"
        >{{ m.label }}</Year
      >
      <Year class="transition-opacity duration-75" :class="{ 'opacity-0': solo }">{{ Math.floor(end) }}</Year>
    </div>
    <!-- a small pale list of technologies (a grey half-way between lighter + lightest, so it survives printing) after a paler, tilted heart, on its own line under the years, so it has the full width before it wraps.
         phones (stacked layout, no page to fit): more room above it + between its lines. text-balance folds it into even rows when it wraps.
         right-aligned, and padded in from the last year by `techPad` -->
    <!-- 'Skills:' is the heading resume parsers look for. it's the first text in the line, so it's read right before the list -->
    <p
      v-if="tech"
      class="mt-2 w-full text-right text-xs leading-5 text-balance text-[#8d909d] sm:-mt-1.5 sm:leading-4"
      :style="{ paddingRight: techPad }"
    >
      <span class="mr-1.5">Skills:</span>
      <!-- <span class="mr-1.5 inline-block -rotate-[12deg] text-[13px] text-lightest">{{ heart }}</span> -->
      {{ tech.join(' • ') }}
    </p>
  </figure>
</template>
