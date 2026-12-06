<script setup>
import ghost from '~/assets/ghost.js'

// back caret, for the left of a NavBar. its greys come from the resume theme, so it needs a .resume-theme parent
defineProps({ home: { type: String, default: '/' } })
</script>

<template>
  <a :href="home" :class="ghost" class="h-9 w-10 text-lighter" aria-label="Back to home" title="Back">
    <svg class="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  </a>
</template>
