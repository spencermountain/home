<script setup>
import Item from './Item.vue'

// items: [{ text, year, link }]
defineProps({ items: Array })
</script>

<template>
  <!-- two left-aligned, half-width columns of grey bullet-points, filling left-to-right. indented a little from the text above -->
  <ul class="flex w-full list-inside list-disc flex-wrap gap-y-1 pl-4 text-sm marker:text-lightest">
    <li v-for="b in items" :key="b.text" class="w-1/2 pr-2"><Item :item="b" /></li>
  </ul>
</template>
