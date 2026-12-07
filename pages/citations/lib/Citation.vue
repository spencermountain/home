<script setup>
import Dot from './Dot.vue'
import config from '../config.js'

// small coloured circle marking which project a citation is about
// const color = computed(() => config.projects[props.project]?.color || 'steelblue')
// item: { project, href, title, source }. the year isn't shown: the list groups by it
defineProps({ item: Object })
</script>

<template>
  <!-- one paper. the whole block is the link, like a workplace on the resume:
       on hover (or keyboard focus) a white background, light-blue outline + soft shadow, and the title in bold azure-blue -->
  <!-- its width is set by the list it's in -->
  <li>
    <a
      :href="item.href"
      class="group col-left w-full rounded-lg py-1.5 pr-2 pl-3 text-black no-underline outline-1 -outline-offset-1 outline-transparent transition-[box-shadow,background-color,outline-color] duration-200 hover:bg-white hover:shadow-[0_1px_5px_rgba(0,0,0,0.16)] focus-visible:bg-white focus-visible:shadow-[0_1px_5px_rgba(0,0,0,0.16)] focus-visible:outline-(--color-light-blue)"
    >
      <!-- project dot + title -->
      <div class="flex items-baseline gap-2.5">
        <div
          class="size-2 min-w-2 min-h-2 rounded-full"
          :style="{ backgroundColor: config.projects[item.project]?.color || 'red' }"
        ></div>
        <!-- <Dot :project="item.project" class="self-start mt-[5px] transition-shadow duration-75 group-hover:shadow-[0_1px_2px_rgba(0,0,0,0.2)] group-focus-visible:shadow-[0_1px_2px_rgba(0,0,0,0.2)]" /> -->
        <!-- a stroke rather than a bold font, so no text moves -->
        <h3
          class="leading-snug transition-colors duration-75 group-hover:text-(--color-azure) group-focus-visible:text-(--color-azure)"
        >
          {{ item.title }}
        </h3>
      </div>
      <!-- where, lined up under the title -->
      <span class="pl-5 text-xs text-lighter">{{ item.source }}</span>
    </a>
  </li>
</template>
