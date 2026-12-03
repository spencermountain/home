<script setup>
// items: [{ image, text, link }] - image is a filename in assets/images
defineProps({ items: Array })

const width = '200px' // of each picture

// every picture in the folder, by filename
const files = import.meta.glob('~/assets/images/*', { eager: true, import: 'default' })
const src = (name) => files[Object.keys(files).find((k) => k.endsWith(`/${name}`))]
</script>

<template>
  <!-- three pictures, spaced evenly, each over a right-aligned description. stacks on phones.
       one with a link is a link all over: the shadow deepens + the description turns navy and underlined on hover -->
  <div class="flex w-full flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-around">
    <component
      :is="g.link ? 'a' : 'div'"
      v-for="g in items"
      :key="g.image"
      :href="g.link || null"
      class="group flex max-w-full flex-col gap-1 text-black no-underline"
      :style="{ width }"
    >
      <div
        class="w-full overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-75 print:border print:border-lightest print:shadow-none"
        :class="{ 'group-hover:shadow-lg': g.link }"
      >
        <img :src="src(g.image)" :alt="g.text" class="aspect-4/3 w-full object-cover" />
      </div>
      <!-- same style as the 2nd line of a workplace -->
      <p
        class="w-full text-right text-sm text-lighter"
        :class="{ 'transition-colors duration-100 group-hover:text-navy group-hover:underline group-hover:decoration-navy': g.link }"
      >
        {{ g.text }}
      </p>
    </component>
  </div>
</template>
