<script setup>
import Dot from './Dot.vue'
import config from '../config.js'

// counts: { project: number of citations }
defineProps({ counts: Object })
</script>

<template>
  <!-- key for the dots: one entry per project, with how many papers cite it -->
  <ul class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-lighter">
    <li v-for="(p, key) in config.projects" :key="key" class="row-left gap-1.5">
      <Dot :project="key" />{{ p.label }} <span class="text-lightest">{{ counts[key] || 0 }}</span>
    </li>
  </ul>
</template>
