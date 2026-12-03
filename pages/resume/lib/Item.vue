<script setup>
import Year from './Year.vue'
import Arrow from './Arrow.vue'

// item: { text, year, link } - year + link are optional
defineProps({ item: Object })
</script>

<template>
  <!-- one bullet's content: text, a blue link arrow hugging it (if it has a link), then a small year.
       links turn navy, underlined + bold on hover (a hairline stroke, so the text doesn't shift or re-wrap) -->
  <component :is="item.link ? 'a' : 'span'" :href="item.link || null" class="group text-black no-underline">
    <span :class="{ 'transition-colors duration-100 group-hover:text-navy group-hover:underline group-hover:decoration-navy group-hover:[-webkit-text-stroke:0.4px]': item.link }">{{ item.text }}</span
    ><Arrow v-if="item.link" class="mb-1.5 -ml-0.5 size-2.5 text-blue" />
  </component>
  <Year v-if="item.year" class="ml-1 text-xs">{{ item.year }}</Year>
</template>
