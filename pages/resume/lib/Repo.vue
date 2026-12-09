<script setup>
// lit: false = dimmed a little, while another project is highlighted. true / null = shown as normal (a line is drawn to a lit one), null = neither. set while a workplace is hovered
const props = defineProps({ repo: Object, lit: { type: Boolean, default: null } })
// hover: this project's name while the mouse is over it, or null. lets the page highlight the workplaces that used it
defineEmits(['hover'])
// how long the project has been going, from the current year
const age = new Date().getFullYear() - props.repo.since
// 12174 -> 12k, 4103 -> 4.1k, 860 -> 860
const plus = { contributors: '+' } // shown after that number
const short = (n) => (n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : n)
</script>

<template>
  <!-- github project. the whole card is the link: title darkens, shadow deepens + a light-blue outline fades in on hover (an outline, so nothing shifts). print: a border instead of the shadow -->
  <a :href="repo.url" target="_blank" rel="noopener" :data-repo="repo.name" @mouseenter="$emit('hover', repo.name)" @focus="$emit('hover', repo.name)" @mouseleave="$emit('hover', null)" @blur="$emit('hover', null)" :class="{ 'opacity-75': lit === false }" class="group col-left w-full max-w-[250px] gap-1 rounded-lg bg-white p-3 text-black no-underline shadow-sm outline-1 outline-transparent transition-[box-shadow,outline-color,opacity] duration-150 hover:shadow-md focus-visible:shadow-md hover:outline-(--color-sky) focus-visible:outline-(--color-sky) print:border print:border-(--color-edge) print:shadow-none">
    <!-- top row: name, stars, then its age in years pushed right, after a small light '>' (more than) -->
    <div class="flex w-full items-center gap-2">
      <h3 class="min-w-0 font-bold text-blue transition-colors duration-100 group-hover:text-(--color-azure) group-focus-visible:text-(--color-azure)">{{ repo.name }}</h3>
      <!-- star (with a faint grey outline) then count, in bold (a hairline stroke). the count shares the name's centre line; Tajawal sits high in its line, so the star is nudged up to match -->
      <span class="row-center shrink-0 gap-1 text-[15px]" :title="`${repo.stars} stars`">
        <svg class="size-5 -translate-y-0.5 stroke-[#b4b6c0]/60 text-yellow" viewBox="0 0 24 24" fill="currentColor" stroke-width="0.75" stroke-linejoin="round"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.1 1.2-6.6-4.8-4.6 6.6-.9z" /></svg>
        <span class="[-webkit-text-stroke:0.4px] print:font-bold print:[-webkit-text-stroke:0]">{{ short(repo.stars) }}</span>
      </span>
      <span class="ml-auto shrink-0 text-xs" :title="`since ${repo.since}`"><span class="mr-0.5 text-[11px] text-lightest">&gt;</span>{{ age }} years</span>
    </div>
    <!-- the nudges below are vertical-align + margins, not transforms or `relative`: chrome writes transformed / positioned text into the pdf last, out of reading order. a text stroke is written twice ('12k12k'), so print uses a real weight -->
    <!-- bottom row, set down a little: two equal, centred callouts - a larger number (in the in-between grey) with a smaller label, tucked in towards it: a touch left + below its baseline. the '+' is small + raised, most of the way to a superscript -->
    <div class="row mt-1 w-full">
      <div v-for="k in ['contributors', 'releases']" :key="k" class="flex flex-1 basis-0 items-baseline justify-center gap-1 leading-tight">
        <span class="text-[1.1rem] text-(--color-mid)">{{ repo[k] }}<span v-if="plus[k]" class="ml-px align-[5px] text-[0.75em] leading-none">{{ plus[k] }}</span></span>
        <span class="-ml-[2px] text-xs"><span class="align-[-2.5px] leading-none">{{ k }}</span></span>
      </div>
    </div>
  </a>
</template>
