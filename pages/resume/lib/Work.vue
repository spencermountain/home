<script setup>
import Year from './Year.vue'
import { colorAt as dot } from '../data.js'

// on: names of the jobs to show as hovered (set from the timeline, a picture, a project...)
defineProps({ jobs: Array, on: { type: Array, default: () => [] } })
// hover: the name of the job under the mouse, or null. lets the timeline highlight its bar
defineEmits(['hover'])
const year = (iso) => iso.slice(0, 4)
// '2019 – 2024', or just '2019' when it started and ended the same year
const span = (j) => [...new Set([year(j.startDate), year(j.endDate)])].join(' – ')
</script>

<template>
  <!-- work history, newest first. set in a little from the photo's left edge.
       on phones, where the columns stack, the (equal-width) workplaces are centred instead -->
  <ol class="col-left -mt-1 -mb-2 ml-0 w-full sm:ml-4">
    <li v-for="(j, i) in jobs" :key="j.name" class="flex w-full justify-center sm:justify-start">
      <!-- the whole workplace is the link (on screen only - see printLinks.js), at one fixed width (just wider than the longest one). highlighted (linked to what's hovered): a white background with an outline in the wires' dimmed light blue (which keeps neighbours apart).
           a real hover (or keyboard focus) looks like a hovered project card, as the about-to-click sign: the full light-blue outline, a soft shadow + the name in bold azure-blue.
           data-on gives the same look when its timeline bar is hovered -->
      <a :href="j.url" data-screen-link :data-job="j.name" :data-on="on.includes(j.name) || null" @mouseenter="$emit('hover', j.name)" @focus="$emit('hover', j.name)" @mouseleave="$emit('hover', null)" @blur="$emit('hover', null)" class="group col-left w-[284px] max-w-full rounded-lg py-1.5 pr-2 pl-3 text-black no-underline outline-1 -outline-offset-1 outline-transparent transition-[box-shadow,background-color,outline-color] duration-200 hover:shadow-[0_1px_5px_rgba(0,0,0,0.16)] focus-visible:shadow-[0_1px_5px_rgba(0,0,0,0.16)] data-on:bg-white data-on:outline-(--color-sky)/45 data-on:hover:outline-(--color-sky) data-on:focus-visible:outline-(--color-sky)">
        <!-- palette dot, name, and its years hugging it -->
        <div class="flex items-baseline gap-2" :style="{ '--dot': dot(i) }">
          <span class="size-2 shrink-0 self-center rounded-full bg-(--dot) transition-shadow duration-75 group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.2)] group-focus-visible:shadow-[0_1px_2px_rgba(0,0,0,0.2)] group-data-on:shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />
          <!-- azure-blue + bold on hover, like a project name (a stroke rather than a bold font, so no text moves) -->
          <h3 class="transition-colors duration-75 group-hover:text-(--color-azure) group-focus-visible:text-(--color-azure) group-hover:[-webkit-text-stroke:0.6px] group-focus-visible:[-webkit-text-stroke:0.6px]">{{ j.name }}</h3>
          <Year class="shrink-0 text-sm">{{ span(j) }}</Year>
        </div>
        <!-- details line up under the name -->
        <p class="pl-4 text-sm text-lighter">{{ j.description }}</p>
        <p class="pl-4 text-[12.5px]">{{ j.summary }}</p>
      </a>
    </li>
  </ol>
</template>
