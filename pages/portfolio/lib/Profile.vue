<script setup>
import headshot from '~/assets/headshot-small.webp'
import { basics } from '~/pages/resume/data.js'

const size = 96 // photo width + height, in px
</script>

<template>
  <!-- who this is, at the top of the portfolio: photo, name in blue, job title in grey. no card or background of its own.
       name + title are the resume's (data.js), in its font + colours -->
  <div class="resume-theme row-left w-full gap-4 font-(family-name:--font-body)">
    <img :src="headshot" :alt="basics.name" :width="size" :height="size" class="aspect-square shrink-0 rounded-lg object-cover" :style="{ width: size + 'px' }" />
    <div class="col-left">
      <h1 class="text-3xl leading-tight font-bold text-[#347c9e]">{{ basics.name }}</h1>
      <p class="font-light text-lighter">{{ basics.label }}</p>
    </div>
  </div>
</template>
