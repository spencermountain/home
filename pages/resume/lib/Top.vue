<script setup>
// ?inline embeds the photo in the page itself, so it can't go missing when printing
// import headshot from '~/assets/headshot-small.webp?inline'
import headshot from '~/assets/headshot-small.webp'
import Strip from './Strip.vue'
import { widths } from './widths.js'
import { colors, sizes, ratio } from '../data.js'

// href: where a click on the photo goes. lit: show the photo as hovered (set while the site link is hovered)
defineProps({ href: String, lit: Boolean })
// hover: true while the mouse is over the photo, so the page can light up the site link too
defineEmits(['hover'])
</script>

<template>
  <!-- top of the resume: a narrow photo column on the left, info filling the rest.
       slots: `head` (name row + description) + default (the bullets under them).
       wide (584px+ = photo + gap + 400): both sit in one column beside the photo.
       narrow: the default slot wraps full-width below first; the head stays beside the photo for as long as it fits -->
  <div class="@container w-full">
    <header class="flex w-full flex-wrap items-start gap-x-6 gap-y-4">
      <!-- photo + colour strip, one width -->
      <div class="col-left w-[155px] shrink-0">
        <!-- the colour bar sits just under the photo, as its own rounded piece -->
        <div class="col w-full gap-0.5">
          <!-- the photo links to the site (on screen only - see printLinks.js). hovered, or `lit`: a shadow thrown down + to the right, so the photo pops up. the pictures at the bottom use the same one -->
          <a
            :href="href"
            target="_blank"
            rel="noopener"
            data-screen-link
            :data-on="lit || null"
            class="block w-full rounded-lg transition-shadow duration-150 data-on:shadow-[3px_4px_8px_rgba(0,0,0,0.22)]"
            @mouseenter="$emit('hover', true)"
            @focus="$emit('hover', true)"
            @mouseleave="$emit('hover', false)"
            @blur="$emit('hover', false)"
          >
            <img
              :src="headshot"
              alt="Spencer Kelly"
              width="155"
              height="155"
              class="aspect-square w-full rounded-lg object-cover"
            />
          </a>
          <Strip class="rounded-full" :colors="colors" :widths="widths(colors.length, sizes, ratio)" />
        </div>
      </div>
      <!-- narrow: `contents` dissolves this box, so its two children wrap on their own. (plain flex classes here: .col-left would out-rank `contents`) -->
      <div class="contents min-w-0 flex-1 flex-col items-start gap-2 @[584px]:flex">
        <!-- basis is the narrowest the name row can be before it drops under the photo -->
        <!-- also a container, so the head's own content can react to how wide it is -->
        <div class="@container flex min-w-0 flex-1 basis-44 flex-col gap-2 @[584px]:w-full @[584px]:flex-none">
          <slot name="head" />
        </div>
        <div class="col-left w-full basis-full gap-4 @[584px]:basis-auto"><slot /></div>
      </div>
    </header>
  </div>
</template>
