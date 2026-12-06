<script setup>
import Y2012 from './years/2012.vue'
import Y2013 from './years/2013.vue'
import Y2014 from './years/2014.vue'
import Y2015 from './years/2015.vue'
import Y2016 from './years/2016.vue'
import Y2017 from './years/2017.vue'
import Y2018 from './years/2018.vue'
import Y2019 from './years/2019.vue'
import Y2020 from './years/2020.vue'
import Y2021 from './years/2021.vue'
import Y2022 from './years/2022.vue'
import Y2023 from './years/2023.vue'
import Y2024 from './years/2024.vue'
import Y2025 from './years/2025.vue'
import Y2026 from './years/2026.vue'
// import Graph from './graph/index.vue'
// the content cards from /resume + /citations, without their page shells
import ResumeCard from '~/pages/resume/resume.vue'
import CitationsCard from '~/pages/citations/citations.vue'
import Fold from './lib/Fold.vue'
import Hello from './lib/Hello.vue'
import Email from './lib/Email.vue'
import config from './config.js'

// the page grey goes on <html> too, so scrolling past the top or bottom shows it rather than white
useHead({ title: '•', htmlAttrs: { class: 'bg-[#f3f3f3]' } })
// Defer images in older years until they approach the viewport.
provide('imageLoading', 'lazy')
</script>

<template>
  <!-- the portfolio keeps its own look: serif, 1.2rem text with a fixed 24px line-height, on a light grey page.
       each year is a card (see lib/Main.vue) -->
  <div class="portfolio min-h-screen bg-[#f3f3f3] font-serif text-[1.2rem] leading-6 text-[#4d4d4d]">
    <!-- the same top bar + back caret as /resume (its greys need the resume theme). no portfolio hover-border on it -->
    <NavBar class="resume-theme [&_a:hover]:border-b-0">
      <template #left><BackButton /></template>
      <!-- copies the email address -->
      <template #right><Email /></template>
    </NavBar>
    <!-- resume, then citations: two cards in a centred column, as wide as they are on their own pages (800px + the side padding).
         resets the portfolio's text size, line-height + link hover-border, so the cards look as they do there -->
    <div class="col mx-auto w-full max-w-[832px] px-2 text-base leading-normal sm:px-4 [&_a:hover]:border-b-0">
      <!-- photo, name + job title, straight on the page -->
      <Hello class="mt-2 mb-5" />
      <!-- embed: without the name + photo block, or the technology list -->
      <Fold id="work" title="Work" small><ResumeCard embed /></Fold>
      <!-- foldable, with its heading outside the card like the years - so the card's own title is off -->
      <Fold id="citations" title="Citations" small
        ><CitationsCard :title="false" :max-height="config.citationsHeight"
      /></Fold>
    </div>
    <div class="mx-4">
      <Y2026 />
      <Y2025 />
      <Y2024 />
      <Y2023 />
      <Y2022 />
      <Y2021 />
      <Y2020 />
      <Y2019 />
      <Y2018 />
      <Y2017 />
      <Y2016 />
      <Y2015 />
      <Y2014 />
      <Y2013 />
      <Y2012 />
      <div class="h-16" />
      <!-- the timeline barchart, switched off for now -->
      <!-- <Graph /> -->
    </div>
  </div>
</template>
