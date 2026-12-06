<script setup>
// the bullet card's list, on the portfolio only: style it freely, the resume has its own (pages/resume/lib/Links.vue).
// items: [{ text, link }] - link is optional
defineProps({ items: Array })
</script>

<template>
  <!-- one column of bullets, spread evenly down whatever height the list is given. greys are the resume theme's -->
  <ul class="flex w-full flex-col justify-around pl-4 text-base leading-snug text-(--color-mid)">
    <li v-for="b in items" :key="b.text" class="relative pl-1">
      <!-- the dot: a small grey circle, centred on the first line of text (1lh is one line: half-way down it, less half the dot).
           drawn, as a list's own marker sits on the baseline + can't be moved -->
      <span class="absolute top-[calc(0.5lh-2px)] -left-3 size-1 rounded-full bg-lighter" aria-hidden="true" />
      <!-- a bullet with a link turns blue + underlined on hover -->
      <a v-if="b.link" :href="b.link" class="text-inherit no-underline transition-colors duration-100 hover:text-blue hover:underline hover:decoration-blue">{{ b.text }}</a>
      <template v-else>{{ b.text }}</template>
    </li>
  </ul>
</template>
