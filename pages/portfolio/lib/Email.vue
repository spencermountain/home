<script setup>
import { basics } from '~/pages/resume/data.js'
import ghost from '~/assets/ghost.js'
import colors from '~/assets/colors.js'

const email = basics.email // the address that gets copied
const label = 'email'
const hint = 'copy' // small grey text under the button, on hover
const width = 110 // px. fixed, so the button doesn't resize when the label swaps
const hover = '#347c9e' // hover colour: the blue of the name
const showFor = 1500 // ms that 'Copied' stays up

// shared by both icons: thin line drawings, in the text's colour
const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': true }

const copied = ref(false)
const copy = async () => {
  await navigator.clipboard.writeText(email)
  copied.value = true
  setTimeout(() => (copied.value = false), showFor)
}
</script>

<template>
  <!-- like the Bluesky/Github links under the bullet card, a little smaller: click copies the email address, and says so for a moment -->
  <button
    type="button"
    :title="email"
    :class="ghost"
    class="group relative h-8 cursor-pointer gap-1.5 font-serif text-base leading-none font-thin text-blue hover:text-(--hover)!"
    :style="{ width: width + 'px', '--color-blue': colors.blue, '--hover': hover }"
    @click="copy"
  >
    <!-- the icon, left of the label: an envelope, swapped for the copy icon on hover. both fill the same box, so they're the same height + centred on the text -->
    <span class="relative size-3.5 shrink-0">
      <svg
        class="absolute inset-0 size-full transition-opacity duration-150"
        :class="{ 'group-hover:opacity-0': !copied }"
        v-bind="icon"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
      <!-- two overlapping sheets. not shown while 'Copied' is -->
      <svg
        class="absolute inset-0 size-full opacity-0 transition-opacity duration-150"
        :class="{ 'group-hover:opacity-100': !copied }"
        v-bind="icon"
      >
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
      </svg>
    </span>
    <span class="relative" aria-live="polite"
      >{{ copied ? 'Copied' : label }}
      <!-- the hint: hangs under the button on hover, taking no room, its end level with the label's. gone while 'Copied' shows -->
      <span
        class="pointer-events-none absolute top-full right-0 mt-2 font-(family-name:--font-body) text-xs font-normal text-lighter opacity-0 transition-opacity duration-150"
        :class="{ 'group-hover:opacity-100': !copied }"
        >{{ hint }}</span
      >
    </span>
  </button>
</template>
