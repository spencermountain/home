<script setup>
import '~/assets/theme.css'
import Top from './lib/Top.vue'
import Split from './lib/Split.vue'
import Bullets from './lib/Bullets.vue'
import Links from './lib/Links.vue'
import Gallery from './lib/Gallery.vue'
import Work from './lib/Work.vue'
import Repo from './lib/Repo.vue'
import Timeline from './lib/Timeline.vue'
import Wires from './lib/Wires.vue'
import CnTower from './lib/CnTower.vue'

import { useFocus } from './lib/focus.js'
import { basics, bullets, work as jobs, projects, ai, gallery, tech } from './data.js'

// embed: for use inside another page. drops everything above the workplaces + projects (name, photo, intro, bullets) + the technology list
defineProps({ embed: Boolean })
// 'spencermountain.dev', the link text for the site
const host = new URL(basics.url).host
// what's hovered, and everything linked to it: a workplace, its projects + the lines between them (see lib/focus.js)
const { focus, job, repo, item } = useFocus()
// the photo + the site link light up together: true while either is hovered
const me = ref(false)
</script>

<template>
  <!-- the resume card, on its own (embeddable in another page). takes all the width it's given.
       paper size, page margins + print handling live in index.vue -->
  <div class="resume-theme col w-full grow font-(family-name:--font-body) text-black">
    <Card>
      <Top v-if="!embed" :href="basics.url" :lit="me" @hover="me = $event">
        <!-- two columns: name + subtitle on the left, location, site + email on the right. the location drops under the name when squeezed -->
        <template #head>
          <div class="flex w-full flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <div class="col-left">
              <h1 class="mt-[5px] text-3xl font-bold text-[#347c9e]">{{ basics.name }}</h1>
              <p class="-mt-1 font-light">{{ basics.label }}</p>
            </div>
            <!-- right-aligned beside the name; left-aligned once it has dropped under it (head narrower than ~380px: name + gap + this) -->
            <div class="flex shrink-0 flex-col items-end @max-[380px]:items-start">
              <!-- the tower's base sits on the text's baseline. the negative top margin lets it rise into the card's top padding instead of pushing this line down -->
              <p class="flex items-end text-[0.8rem] text-lighter">
                {{ basics.location.city }}, {{ basics.location.country }}
                <CnTower :size="25" class="-mt-3 mb-1 ml-2 rotate-355" />
              </p>
              <!-- the site: a light link - small, plain blue, no underline. it's only underlined on hover, keyboard focus, or while the photo is hovered -->
              <a
                :href="basics.url"
                target="_blank"
                rel="noopener"
                :data-on="me || null"
                class="text-[13px] whitespace-nowrap no-underline data-on:underline data-on:decoration-blue"
                @mouseenter="me = true"
                @focus="me = true"
                @mouseleave="me = false"
                @blur="me = false"
                >{{ host }}</a
              >
              <!-- the email: the one dark, heavy link up here - bold, in the name's blue, underlined on hover -->
              <a
                :href="`mailto:${basics.email}`"
                class="text-[0.9rem] font-bold whitespace-nowrap text-[#347c9e] no-underline hover:underline hover:decoration-[#347c9e] focus-visible:underline focus-visible:decoration-[#347c9e]"
                >{{ basics.email }}</a
              >
              <div class="flex gap-2">
                <!-- <a href="https://github.com/spencermountain" class="text-sm">github.com</a> -->
                <!-- <a href="https://tangled.org/spencermountain.dev" class="text-sm">tangled.org</a> -->
                <!-- <a href="https://linkedin.com/in/spencermountain" class="text-sm">linkedIn</a> -->
              </div>
            </div>
          </div>
          <!-- description, under the name row -->
          <p class="w-full text-[0.9rem]">
            {{ basics.intro.pre
            }}<a
              :href="basics.intro.url"
              target="_blank"
              rel="noopener"
              class="whitespace-nowrap no-underline transition-colors duration-100 hover:text-(--color-azure) focus-visible:text-(--color-azure) hover:underline focus-visible:underline hover:decoration-(--color-azure) focus-visible:decoration-(--color-azure) hover:[-webkit-text-stroke:0.6px] focus-visible:[-webkit-text-stroke:0.6px]"
              >{{ basics.intro.link }}</a
            >{{ basics.intro.post }}
          </p>
        </template>
        <Bullets :items="bullets" class="mt-1" @hover="item" />
      </Top>

      <!-- the wires sit behind the columns: cards (and the hovered workplace) have a background, so a line only shows in the space between -->
      <!-- print: no wires, and the columns go back into the normal flow - a raised (z-index) box is written into the pdf last, so resume parsers would read the work history after the pictures -->
      <!-- embed: nothing above it, so a little extra room at the top of the card -->
      <div class="relative w-full print:static" :class="embed ? 'mt-4' : 'mt-6'">
        <Wires :lines="focus.lines" />
        <Split class="relative z-10 print:static">
          <template #left><Work :jobs="jobs" :on="focus.jobs" @hover="job" /></template>
          <template #right>
            <!-- stacked (phones): as wide as a workplace + centred like them, so the two blocks line up -->
            <div class="col-left mx-auto w-[280px] max-w-full gap-2 sm:mx-0 sm:w-full">
              <!-- the negative margin eats most of the gap under the label -->
              <h2 class="-mt-1.5 -mb-1 -ml-4 text-sm text-lighter">Projects:</h2>
              <!-- a hovered workplace lights up the projects used there (and draws a line to each) + dims the rest. a hovered project does the reverse -->
              <Repo
                v-for="p in projects"
                :key="p.name"
                :repo="p"
                :lit="focus.repos.length ? focus.repos.includes(p.name) : null"
                @hover="repo"
              />
              <h2 class="mt-1.5 -mb-1 -ml-4 text-sm text-lighter">Research:</h2>
              <Links :items="ai" @hover="item" />
            </div>
          </template>
        </Split>
      </div>

      <!-- auto margins: any spare height is shared equally above + below the pictures, which also pins the timeline to the bottom -->
      <Gallery :items="gallery" class="my-auto pt-6" @hover="job" />

      <!-- at the bottom of the card, dipping into its bottom padding (the tech list hangs down into it) -->
      <Timeline
        :jobs="jobs"
        :tech="embed ? null : tech"
        :on="focus.jobs"
        class="pt-6"
        :class="{ '-mb-[10px]': !embed }"
        @hover="job"
      />
    </Card>
  </div>
</template>
