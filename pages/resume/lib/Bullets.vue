<script setup>
import Item from './Item.vue'

// items: [{ text, year, link, job, project }] - `job` / `project` name a workplace / project the bullet belongs to
defineProps({ items: Array })
// hover: the bullet under the mouse, or null. lets the page highlight what it's linked to
defineEmits(['hover'])
</script>

<template>
  <!-- two left-aligned, half-width columns of bullet-points, filling left-to-right.
       same markers as Links.vue: hung outside each item, in its left margin (inside markers print differently in a pdf) -->
  <ul class="flex w-full list-outside list-disc flex-wrap gap-y-1 text-sm marker:text-black">
    <li v-for="b in items" :key="b.text" class="ml-4 w-[calc(50%-1rem)] pr-2 pl-1" @mouseenter="$emit('hover', b)" @focusin="$emit('hover', b)" @mouseleave="$emit('hover', null)" @focusout="$emit('hover', null)"><Item :item="b" /></li>
  </ul>
</template>
