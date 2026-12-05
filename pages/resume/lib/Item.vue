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
       the year is the first thing to go: it sits in a zero-height box beside the text, so when there's no room and it wraps
       to a line of its own, that line has no height + the year is clipped away. only after that does the text itself wrap -->
  <div class="flex flex-wrap overflow-hidden">
    <span class="min-w-0">
      <span v-if="item.pre" class="mr-1 text-xs text-lighter">{{ item.pre.trim() }}</span>
      <component :is="item.link ? 'a' : 'span'" :href="item.link || null" class="group text-black no-underline">
        <span :class="{ 'transition-colors duration-100 group-hover:text-blue group-hover:underline group-hover:decoration-blue group-hover:[-webkit-text-stroke:0.4px]': item.link }">{{ item.text.slice(0, cut) }}<span class="whitespace-nowrap">{{ item.text.slice(cut) }}<Arrow v-if="item.link" class="mb-2 -ml-[3px] size-2.5 text-blue" /></span></span>
      </component>
    </span>
    <!-- nudged down onto the text's baseline: its smaller line box sits higher than the text's -->
    <span v-if="item.year" class="ml-1 h-0 translate-y-[2px]"><Year class="text-xs">{{ item.year }}</Year></span>
  </div>
</template>
