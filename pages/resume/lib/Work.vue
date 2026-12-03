<script setup>
import Year from './Year.vue'
import { colorAt as dot } from '../data/palette.js'

// active: name of a job to show as hovered (set from the timeline)
defineProps({ jobs: Array, active: String })
// hover: the name of the job under the mouse, or null. lets the timeline highlight its bar
defineEmits(['hover'])
const year = (iso) => iso.slice(0, 4)
// '2019 – 2024', or just '2019' when it started and ended the same year
const span = (j) => [...new Set([year(j.startDate), year(j.endDate)])].join(' – ')
</script>

<template>
  <!-- work history, newest first. set in a little from the photo's left edge (less so on phones) -->
  <ol class="col-left -mt-1 -mb-2 ml-0 w-full gap-1 sm:ml-5">
    <li v-for="(j, i) in jobs" :key="j.name" class="w-full">
      <!-- the whole workplace is the link, at one fixed width. on hover: the name's underline fades in + soft shadows.
           data-on gives the same look when its timeline bar is hovered -->
      <a :href="j.url" :data-on="j.name === active || null" @mouseenter="$emit('hover', j.name)" @mouseleave="$emit('hover', null)" class="group col-left w-[360px] max-w-full rounded-lg p-2 text-black no-underline transition-shadow duration-200 hover:shadow-[0_1px_5px_rgba(0,0,0,0.16)] data-on:shadow-[0_1px_5px_rgba(0,0,0,0.16)]">
        <!-- palette dot, name, and its years hugging it -->
        <div class="flex items-baseline gap-2" :style="{ '--dot': dot(i) }">
          <span class="size-2 shrink-0 self-center rounded-full bg-(--dot) transition-shadow duration-75 group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.2)] group-data-on:shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />
          <!-- always underlined, but in a clear colour: on hover it fades to the dot's colour, so no text moves -->
          <h3 class="underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-150 group-hover:text-darkest group-hover:decoration-(--dot) group-data-on:text-darkest group-data-on:decoration-(--dot)">{{ j.name }}</h3>
          <Year class="shrink-0 text-sm">{{ span(j) }}</Year>
        </div>
        <!-- details line up under the name -->
        <p class="pl-4 text-sm text-lighter">{{ j.description }}</p>
        <p class="pl-4 text-[13px]">{{ j.summary }}</p>
      </a>
    </li>
  </ol>
</template>
