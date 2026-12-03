<script setup>
// ?inline embeds the photo in the page itself, so it can't go missing when printing
// import headshot from '~/assets/headshot-small.webp?inline'
import headshot from '~/assets/headshot-small.webp'
import Strip from './Strip.vue'
import Arrow from './Arrow.vue'
import { widths } from './widths.js'
import { colors, sizes, ratio } from '../data/palette.js'

defineProps({ email: String })
</script>

<template>
  <!-- top of the resume: a narrow photo column on the left, info filling the rest.
       slots: `head` (name row + description) + default (the bullets under them).
       wide (604px+ = photo + gap + 400): both sit in one column beside the photo.
       narrow: the default slot wraps full-width below first; the head stays beside the photo for as long as it fits -->
  <div class="@container w-full">
    <header class="flex w-full flex-wrap items-start gap-x-6 gap-y-4">
      <!-- photo, colour strip + email, all one width -->
      <div class="col-left w-[180px] shrink-0 gap-2">
        <!-- the colour bar sits just under the photo, as its own rounded piece -->
        <div class="col w-full gap-0.5">
          <img
            :src="headshot"
            alt="Spencer Kelly"
            width="180"
            height="180"
            class="aspect-square w-full rounded-lg object-cover"
          />
          <Strip class="rounded-full" :colors="colors" :widths="widths(colors.length, sizes, ratio)" />
        </div>
        <!-- monospace, blue, no underline -->
        <a
          :href="`mailto:${email}`"
          class="font-mono text-[12px] font-medium whitespace-nowrap no-underline transition-colors duration-100 hover:text-navy hover:underline hover:decoration-navy"
          >{{ email }}<Arrow class="mb-1.5 -ml-0.5 size-2.5"
        /></a>
      </div>
      <!-- narrow: `contents` dissolves this box, so its two children wrap on their own. (plain flex classes here: .col-left would out-rank `contents`) -->
      <div class="contents min-w-0 flex-1 flex-col items-start gap-4 @[604px]:flex">
        <!-- basis is the narrowest the name row can be before it drops under the photo -->
        <!-- also a container, so the head's own content can react to how wide it is -->
        <div class="@container flex min-w-0 flex-1 basis-44 flex-col gap-4 @[604px]:w-full @[604px]:flex-none">
          <slot name="head" />
        </div>
        <div class="col-left w-full basis-full gap-4 @[604px]:basis-auto"><slot /></div>
      </div>
    </header>
  </div>
</template>
