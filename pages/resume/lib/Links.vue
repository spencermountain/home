<script setup>
import Item from './Item.vue'

// items: [{ text, year, link, job, project }] - `job` / `project` name a workplace / project the bullet belongs to
defineProps({ items: Array })
// hover: the bullet under the mouse, or null. lets the page highlight what it's linked to
defineEmits(['hover'])
</script>

<template>
  <!-- one column of bullets. markers hang outside so wrapped lines stay aligned.
       print: a touch wider than its column (into the page margin), so the longest bullet keeps its year -->
  <ul class="col-left w-full list-outside print:w-[calc(100%+0.75rem)] list-disc gap-1.5 pl-4 text-sm leading-snug marker:text-black">
    <li v-for="b in items" :key="b.text" class="pl-1" @mouseenter="$emit('hover', b)" @focusin="$emit('hover', b)" @mouseleave="$emit('hover', null)" @focusout="$emit('hover', null)"><Item :item="b" /></li>
  </ul>
</template>
