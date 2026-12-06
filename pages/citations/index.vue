<script setup>
import config from './config.js'
import Citations from './citations.vue'

useHead({ title: config.title })
</script>

<template>
  <!-- nav, card + footer come from the shared shell -->
  <Shell :home="config.home">
    <Citations />
  </Shell>
</template>
