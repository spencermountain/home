<script setup>
import config from '../config.js'

// small coloured circle marking which project a citation is about
const props = defineProps({ project: { type: String, default: '' } })
const color = computed(() => config.projects[props.project]?.color || 'steelblue')
</script>

<template>
  <span class="size-2.5 shrink-0 rounded-full" :style="{ backgroundColor: color }" />
</template>
