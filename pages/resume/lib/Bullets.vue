<script setup>
import Year from './Year.vue'

defineProps({ items: Array })
</script>

<template>
  <!-- two columns of bullet-points, each ending in a light year -->
  <ul class="flex w-full list-inside list-disc flex-wrap gap-y-1 text-sm marker:text-lightest">
    <li v-for="b in items" :key="b.text" class="w-1/2 pr-2">{{ b.text }} <Year>{{ b.year }}</Year></li>
  </ul>
</template>
