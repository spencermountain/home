<script setup>
import Item from './Item.vue'
import { colors } from '../data/palette.js'

// items: [{ text, year, link }]
defineProps({ items: Array })
</script>

<template>
  <!-- two columns of bullet-points. dots cycle through the palette -->
  <ul class="flex w-full list-inside list-disc flex-wrap gap-y-1 text-sm marker:text-(--dot)">
    <li v-for="(b, i) in items" :key="b.text" class="w-1/2 pr-2" :style="{ '--dot': colors[i % colors.length].hex }">
      <Item :item="b" />
    </li>
  </ul>
</template>
