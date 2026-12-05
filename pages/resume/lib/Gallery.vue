<script setup>
// items: [{ image, text, year, link }] - year + link are optional - image is a filename in assets/images
const props = defineProps({ items: Array })

const width = '170px' // of each picture
const printWidth = '160px' // a touch smaller in the pdf, so two rows fit on the page
const perRow = 3
const printRows = 2 // rows that make it into the pdf
// the items, cut into rows
const rows = computed(() => props.items.flatMap((_, i) => (i % perRow ? [] : [props.items.slice(i, i + perRow)])))

// every picture in the folder, by filename
const files = import.meta.glob('~/assets/images/*', { eager: true, import: 'default' })
const src = (name) => files[Object.keys(files).find((k) => k.endsWith(`/${name}`))]
</script>

<template>
  <!-- pictures, three to a row + spaced evenly, each over a right-aligned description. stacks on phones.
       print: the first `printRows` rows only.
       one with a link is a link all over: the shadow deepens + the description turns dark grey + bold on hover (a hairline stroke, so it doesn't shift) -->
  <div class="flex w-full flex-col gap-6 print:gap-3" :style="{ '--pic': width, '--pic-print': printWidth }">
  <div
    v-for="(row, r) in rows"
    :key="r"
    class="flex w-full flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-around"
    :class="{ 'print:hidden': r >= printRows }"
  >
    <component
      :is="g.link ? 'a' : 'div'"
      v-for="g in row"
      :key="g.image"
      :href="g.link || null"
      class="group flex w-(--pic) max-w-full flex-col gap-1 text-black no-underline print:w-(--pic-print)"
    >
      <div
        class="w-full overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-75 print:border print:border-lightest print:shadow-none"
        :class="{ 'group-hover:shadow-lg': g.link }"
      >
        <img :src="src(g.image)" :alt="g.text" class="aspect-4/3 w-full object-cover" />
      </div>
      <!-- same style as the 2nd line of a workplace, then a small monospace year in a paler grey, if it has one.
           one line only: a description wider than its picture spills out to the left -->
      <p class="flex w-full items-baseline justify-end text-sm whitespace-nowrap text-lighter">
        <span :class="{ 'transition-colors duration-100 group-hover:text-darker group-hover:[-webkit-text-stroke:0.4px]': g.link }">{{ g.text }}</span>
        <span v-if="g.year" class="ml-1.5 font-mono text-[11px] text-lightest">{{ g.year }}</span>
      </p>
    </component>
  </div>
  </div>
</template>
