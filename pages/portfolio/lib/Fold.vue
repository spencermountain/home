<script setup>
// accordion section: a blue heading that sits outside its card. click it to fold the content away.
// without a title it can't be folded: the content is just always shown
// note: small grey text beside the title (optional)
const props = defineProps({ title: String, id: String, note: String, open: { type: Boolean, default: true } })
// a link straight to a folded section (like #2014) opens it
const start = props.open || (!!props.id && location.hash === `#${props.id}`)
</script>

<template>
  <!-- no title: nothing to click, so it's just the content, always shown (spaced like an open section) -->
  <div v-if="!title" :id="id" class="mb-14 w-full min-w-0"><slot /></div>
  <!-- a native <details>: no state to keep, and keyboard + screen-reader support comes free.
       folded sections sit close together, as a list of headings. open ones get room below their card -->
  <details v-else :id="id" :open="start" class="group mb-2.5 w-full min-w-0 open:mb-14">
    <!-- chevron, title, then a small note. sticks out a little to the left of the card (on screens with room for it) -->
    <summary class="group/head flex cursor-pointer list-none items-baseline gap-1 select-none group-open:mb-1.5 sm:-ml-8 [&::-webkit-details-marker]:hidden">
      <!-- chevron: points right when shut, down when open -->
      <svg class="size-4 shrink-0 self-center text-lightgrey transition-transform duration-150 group-open:rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 6l6 6-6 6" />
      </svg>
      <!-- a darker blue on hover. with a note, the title has a set width (4 digits fit), so the notes of a column of years line up -->
      <h2 class="font-serif text-[2rem] leading-none font-thin text-blue transition-colors duration-100 group-hover/head:text-navy" :class="{ 'w-20': note }">{{ title }}</h2>
      <!-- small + light grey, just in from the title -->
      <span v-if="note" class="ml-1 font-sans text-xs leading-none text-lightgrey">{{ note }}</span>
    </summary>
    <slot />
  </details>
</template>

<style scoped>
/* the browser wraps the folded content in its own box, which the page's `box-sizing: inherit` chain passes through -
   without this, everything inside goes back to content-box and the cards come out wider than their column */
details::details-content {
  box-sizing: border-box;
}
</style>
