<script setup>
import Year from './Year.vue'
import { colors } from '../data/palette.js'

defineProps({ items: Array })
</script>

<template>
  <!-- two columns of bullet-points, each ending in a light year. dots cycle through the palette -->
  <ul class="flex w-full list-inside list-disc flex-wrap gap-y-1 text-sm marker:text-(--dot)">
    <li v-for="(b, i) in items" :key="b.text" class="w-1/2 pr-2" :style="{ '--dot': colors[i % colors.length].hex }">
      {{ b.text }} <Year>{{ b.year }}</Year>
    </li>
  </ul>
</template>
