<script setup>
import Item from './Item.vue'

// items: [{ text, year, link }]
defineProps({ items: Array })
</script>

<template>
  <!-- one column of bullets. markers hang outside so wrapped lines stay aligned -->
  <ul class="col-left w-full list-outside list-disc gap-1.5 pl-4 text-sm leading-snug marker:text-black">
    <li v-for="b in items" :key="b.text" class="pl-1"><Item :item="b" /></li>
  </ul>
</template>
