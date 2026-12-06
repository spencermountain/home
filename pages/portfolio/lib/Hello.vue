<script setup>
import headshot from '~/assets/headshot-small.webp'
import { basics } from '~/pages/resume/data.js'
import Bullets from './Bullets.vue'
import ghost from '~/assets/ghost.js'
import colors from '~/assets/colors.js'
import Arrow from '~/pages/resume/lib/Arrow.vue'
import { widths } from '~/pages/resume/lib/widths.js'
import Strip from './Strip.vue'
import config from '../config.js'

const size = 150 // photo width + height, in px
const cardWidth = size * 2.5 // the bullet card's width: 2.5x the photo. its height follows from `ratio`
const ratio = 2.16 // the bullet card's width : height
const linkWidth = 150 // each link under the card, in px
const hover = '#347c9e' // link hover colour: the blue of the name
// the bullet card's lines. each can also take a `link`
const bullets = [
  { text: 'Software has barely even started.' },
  { text: 'Clear information is always possible.' },
  { text: 'New internets should happen.' },
  { text: 'Cities are exciting.' }
]
// the colour bar under the photo: palette + sizes are in config.js
const strip = config.strip
// the links under the card. they open in a new tab
const links = [
  { label: 'Bluesky', href: 'https://bsky.app/profile/spencermountain.dev' },
  { label: 'Github', href: 'https://github.com/spencermountain' }
  // { label: 'blog', href: 'https://blog.spencermounta.in/' }
]
</script>

<template>
  <!-- who this is, at the top of the portfolio: photo, name in blue, job title in grey. no card or background of its own.
       name + title are the resume's (data.js), in its font + colours -->
  <!-- 800px at most, the same as the cards below it -->
  <!-- @container: the photo row reacts to how wide this is -->
  <div class="resume-theme @container row-left w-full max-w-[800px] gap-4 font-(family-name:--font-body) col-left">
    <div class="col-left mt-8">
      <h1 class="text-2xl leading-tight font-bold text-[#347c9e]">Spencer Kelly</h1>
      <p class="font-light text-lighter ml-8">well-meaning software developer</p>
      <p class="font-light text-lighter ml-8">believer in the web</p>
    </div>
    <!-- photo, with the highlights card right beside it: tops level, one gap apart, both pushed to the right
         (so the card ends where the cards below end). the card wraps under the photo when there's no room for both, and then the two are centred.
         549px is where that happens: photo + gap + card (150 + 24 + 375). update it if `size` or `cardWidth` change -->
    <div class="flex w-full flex-wrap items-start justify-center gap-x-6 gap-y-4 @[549px]:justify-end">
      <!-- photo, with the colour bar just under it as its own rounded piece (as on the resume). its top is level with the card's -->
      <div class="col shrink-0 gap-0.5" :style="{ width: size + 'px' }">
        <img
          :src="headshot"
          :alt="basics.name"
          :width="size"
          :height="size"
          class="aspect-square w-full max-w-none rounded-lg object-cover"
        />
        <Strip
          class="rounded-full"
          :colors="strip.colors"
          :widths="widths(strip.colors.length, strip.sizes, strip.ratio)"
        />
      </div>
      <!-- the card (`cardWidth` at most), with the links centred under it -->
      <!-- @container: the card's height is worked out from this column's width -->
      <div class="@container col max-w-full gap-2" :style="{ width: cardWidth + 'px' }">
        <!-- four beliefs, in one column (Bullets.vue: the list's own look is all in there). the card keeps its shape (`ratio`) for as long as the bullets fit:
             on a very small screen, where they wrap onto more lines, it grows taller instead rather than spill out.
             so the shape is a minimum height (width / ratio; 100cqw is the column's width), not a fixed aspect-ratio.
             the bullets are spaced evenly down its height -->
        <section
          class="flex w-full rounded-xl bg-foreground px-6 py-3 shadow-[1px_1px_5px_rgba(0,0,0,0.1)]"
          :style="{ minHeight: `calc(100cqw / ${ratio})` }"
        >
          <Bullets :items="bullets" />
        </section>
        <!-- links elsewhere, in the site's blue + serif. each is a fixed-width block, all of it clickable:
             on hover it gets the ghost fill (like the nav buttons'), turns the blue of the name + shows the 'opens a link' arrow -->
        <nav class="row-center max-w-full gap-1" :style="{ '--color-blue': colors.blue, '--hover': hover }">
          <a
            v-for="l in links"
            :key="l.label"
            :href="l.href || null"
            target="_blank"
            rel="noopener"
            :class="ghost"
            class="group h-9 min-w-0 shrink! font-serif text-lg leading-none font-thin text-blue hover:text-(--hover)!"
            :style="{ width: linkWidth + 'px' }"
          >
            <!-- the arrow hangs off the end of the label, so the label stays centred when it appears -->
            <span class="relative"
              >{{ l.label
              }}<Arrow
                class="absolute top-0 left-full ml-0.5 size-2.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            /></span>
          </a>
        </nav>
      </div>
    </div>
  </div>
</template>
