<script setup>
import Item from './Item.vue'

// items: [{ text, year, link }]
defineProps({ items: Array })
</script>

<template>
  <!-- two left-aligned, half-width columns of bullet-points, filling left-to-right.
       same markers as Links.vue: hung outside each item, in its left margin (inside markers print differently in a pdf) -->
  <ul class="flex w-full list-outside list-disc flex-wrap gap-y-1 text-sm marker:text-black">
    <li v-for="b in items" :key="b.text" class="ml-4 w-[calc(50%-1rem)] pr-2 pl-1"><Item :item="b" /></li>
  </ul>
</template>
