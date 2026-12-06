<script setup>
// accordion section: a blue heading that sits outside its card. click it to fold the content away.
// without a title it can't be folded: the content is just always shown
// note: small grey text beside the title (optional). small: a much smaller title, for the sections that aren't years
const props = defineProps({ title: String, id: String, note: String, small: Boolean, open: { type: Boolean, default: true } })
// a link straight to a folded section (like #2014) opens it
const start = props.open || (!!props.id && location.hash === `#${props.id}`)

const el = ref(null) // the <details>
// a click on an open card's background folds it. links, videos + buttons inside keep working, and so does selecting text
const fold = (e) => {
  if (e.target.closest('a, button, video, input, summary') || String(getSelection())) return
  el.value.open = false
  // a long card may have had its heading scrolled off the top: bring it back
  if (el.value.getBoundingClientRect().top < 0) el.value.scrollIntoView()
}
</script>

<template>
  <!-- no title: nothing to click, so it's just the content, always shown (spaced like an open section) -->
  <div v-if="!title" :id="id" class="mb-14 w-full min-w-0"><slot /></div>
  <!-- a native <details>: no state to keep, and keyboard + screen-reader support comes free.
       its group is named (group/fold): a plain `group`'d make every group-hover: inside the card fire whenever the card is hovered.
       folded sections sit close together, as a list of headings. open ones get room below their card -->
  <details v-else :id="id" ref="el" :open="start" class="group/fold mb-2.5 w-full min-w-0 open:mb-14">
    <!-- chevron, title, then a small note. sticks out a little to the left of the card, on screens with room for it:
         900px+ (the 800px column + the nudge + the page's side padding). narrower, it sits flush so the chevron isn't cut off -->
    <summary class="group/head flex cursor-pointer list-none items-baseline gap-1 select-none group-open/fold:mb-1.5 min-[900px]:-ml-8 [&::-webkit-details-marker]:hidden">
      <!-- chevron: points right when shut, down when open -->
      <svg class="size-4 shrink-0 self-center text-lightgrey transition-transform duration-150 group-open/fold:rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 6l6 6-6 6" />
      </svg>
      <!-- blue (small: grey), a darker shade on hover - of the heading, or of the card (which also folds it away on a click). with a note, the title has a set width (4 digits fit), so the notes of a column of years line up -->
      <h2 class="font-serif leading-none font-thin transition-colors duration-150" :class="[small ? 'text-base text-grey group-hover/head:text-dimgrey group-has-[.fold-body:hover]/fold:text-dimgrey' : 'text-[2rem] text-blue group-hover/head:text-navy group-has-[.fold-body:hover]/fold:text-navy', { 'w-20': note }]">{{ title }}</h2>
      <!-- small + light grey, just in from the title -->
      <span v-if="note" class="ml-1 font-sans text-xs leading-none text-lightgrey">{{ note }}</span>
    </summary>
    <!-- the card: click its background to fold it. hovered, it lifts a touch (a slightly deeper shadow) + its heading darkens, as the sign it can be clicked away -->
    <div class="fold-body w-full min-w-0 cursor-pointer" @click="fold"><slot /></div>
  </details>
</template>

<style scoped>
/* the browser wraps the folded content in its own box, which the page's `box-sizing: inherit` chain passes through -
   without this, everything inside goes back to content-box and the cards come out wider than their column */
details::details-content {
  box-sizing: border-box;
}
/* the card inside is another component's, so reach in for its hover shadow */
.fold-body :deep(.card) {
  transition: box-shadow 0.15s;
}
.fold-body:hover :deep(.card) {
  box-shadow: 1px 1px 7px rgba(0, 0, 0, 0.14);
}
</style>
