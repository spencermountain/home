<script setup>
// items: [{ image, alt, text, year, link, job }] - alt, year, link + job are optional - image is a filename in assets/images
defineProps({ items: Array })
// hover: the workplace (`job`) of the picture under the mouse, or null. lets the page highlight that workplace
defineEmits(['hover'])

const width = '170px' // of each picture
const printWidth = '134px' // smaller in the pdf, so two rows fit on one Letter page
const printCount = 6 // pictures that make it into the pdf (two rows of three)

// every picture in the folder, by filename
const files = import.meta.glob('~/assets/images/*', { eager: true, import: 'default' })
const src = (name) => files[Object.keys(files).find((k) => k.endsWith(`/${name}`))]
</script>

<template>
  <!-- pictures, each over a right-aligned description. every picture is centred in an equal cell:
       three to a row, then two (under 560px wide), then one (under 380px). print: the first `printCount` only.
       one with a link is a link all over (on screen only - see printLinks.js): it pops up on the same shadow as the profile photo + the description turns light blue + bold + the year a darker grey on hover (a hairline stroke, so it doesn't shift) -->
  <div class="@container w-full" :style="{ '--pic': width, '--pic-print': printWidth }">
    <div class="flex w-full flex-wrap gap-y-4 print:gap-y-2">
      <div
        v-for="(g, i) in items"
        :key="g.image"
        class="flex w-full justify-center @[380px]:w-1/2 @[560px]:w-1/3"
        :class="{ 'print:hidden': i >= printCount }"
      >
        <component
          :is="g.link ? 'a' : 'div'"
          :href="g.link || null"
          :target="g.link ? '_blank' : null"
          :rel="g.link ? 'noopener' : null"
          data-screen-link
          @mouseenter="g.job && $emit('hover', g.job)" @focus="g.job && $emit('hover', g.job)"
          @mouseleave="g.job && $emit('hover', null)" @blur="g.job && $emit('hover', null)"
          class="group flex w-(--pic) max-w-full flex-col gap-1 text-black no-underline print:w-(--pic-print)"
        >
          <div
            class="w-full overflow-hidden rounded-lg bg-white shadow-sm transition-shadow duration-150 print:border print:border-(--color-edge) print:shadow-none"
            :class="{ 'group-hover:shadow-[3px_4px_8px_rgba(0,0,0,0.22)] group-focus-visible:shadow-[3px_4px_8px_rgba(0,0,0,0.22)]': g.link }"
          >
            <img :src="src(g.image)" :alt="g.alt || g.text" class="aspect-4/3 w-full object-cover" />
          </div>
          <!-- same style as the 2nd line of a workplace, then a small monospace year in a paler grey, if it has one.
               one line only: a description wider than its picture spills out to the left -->
          <p class="flex w-full items-baseline justify-end text-sm whitespace-nowrap text-lighter">
            <span :class="{ 'transition-colors duration-100 group-hover:text-(--color-sky) group-focus-visible:text-(--color-sky) group-hover:[-webkit-text-stroke:0.4px] group-focus-visible:[-webkit-text-stroke:0.4px]': g.link }">{{ g.text }}</span>
            <span v-if="g.year" class="ml-2.5 font-mono text-[11px] text-lightest" :class="{ 'transition-colors duration-100 group-hover:text-lighter group-focus-visible:text-lighter': g.link }">{{ g.year }}</span>
          </p>
        </component>
      </div>
    </div>
  </div>
</template>
