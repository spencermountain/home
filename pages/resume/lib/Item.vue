<script setup>
import Year from './Year.vue'
import Arrow from './Arrow.vue'

// item: { pre, text, year, link } - pre, year + link are optional
const props = defineProps({ item: Object })
// the last word is kept on one line with the link arrow, so the arrow never wraps on its own
const cut = computed(() => props.item.text.lastIndexOf(' ') + 1)
</script>

<template>
  <!-- one bullet's content: a small, lighter `pre` (if it has one), text, a blue link arrow hugging it (if it has a link), then a small year.
       links turn link-blue, underlined + bold on hover (a hairline stroke, so the text doesn't shift or re-wrap).
       the years are the least important part:
       - screen: they all go at once on screens narrower than 790px - the widest at which a year still forces a bullet to wrap
       - print (no breakpoints there): a year that doesn't fit beside its text is dropped, rather than taking a line of its own.
         it sits in a zero-height box, so when it wraps onto its own line that line has no height + the year is clipped away.
       no transforms or `relative` in print: chrome writes those into the pdf last, so a parser would read the year far from its text -->
  <div class="print:flex print:flex-wrap print:overflow-hidden">
    <span class="print:min-w-0">
      <span v-if="item.pre" class="mr-1 text-xs text-lighter">{{ item.pre.trim() }}</span>
      <component :is="item.link ? 'a' : 'span'" :href="item.link || null" :target="item.link ? '_blank' : null" :rel="item.link ? 'noopener' : null" class="group text-black no-underline">
        <span :class="{ 'transition-colors duration-100 group-hover:text-blue group-focus-visible:text-blue group-hover:underline group-focus-visible:underline group-hover:decoration-blue group-focus-visible:decoration-blue group-hover:[-webkit-text-stroke:0.4px] group-focus-visible:[-webkit-text-stroke:0.4px]': item.link }">{{ item.text.slice(0, cut) }}<span class="whitespace-nowrap">{{ item.text.slice(cut) }}<Arrow v-if="item.link" class="mb-2 -ml-[3px] size-2.5 text-blue" /></span></span>
      </component>
    </span>
    <span v-if="item.year" class="ml-1 max-[789px]:hidden print:h-0"><Year class="text-xs print:mt-px print:inline-block">{{ item.year }}</Year></span>
  </div>
</template>
