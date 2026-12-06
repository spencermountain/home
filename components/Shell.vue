<script setup>
import '~/assets/theme.css'
import ghost from '~/assets/ghost.js'

// shared page shell (resume, citations): back button + nav, a centred column for the card, and a footer
defineProps({ home: { type: String, default: '/' } })
// the page tint goes on <html> too, so scrolling past the top or bottom shows it rather than white
useHead({ htmlAttrs: { class: 'resume-theme bg-background' } })

// the ghost button classes are handed to the #middle + #right slots, so a page's own nav buttons match the back button
</script>

<template>
  <!-- nav + card + footer on a tinted page. no print logic - a page adds that itself -->
  <div class="resume-theme col min-h-screen min-w-80 bg-background font-(family-name:--font-body) text-black">
    <NavBar>
      <template #left>
        <BackButton :home="home" />
      </template>
      <template #middle><slot name="middle" :ghost="ghost" /></template>
      <!-- far right of the screen, mirroring the back button -->
      <template #right><slot name="right" :ghost="ghost" /></template>
    </NavBar>

    <!-- the card grows to fill the space between the bars, up to 800px wide -->
    <main class="col w-full grow px-2 sm:px-4">
      <div class="col w-full max-w-(--size-full) grow">
        <slot />
      </div>
    </main>

    <FootBar><slot name="footer" /></FootBar>
  </div>
</template>
