<script setup>
import config from '../config.js'

const { ratio, minHeight } = config.split
</script>

<template>
  <!-- full-width two columns, the left one wider by `ratio`, with a rule between them. stacks on phones -->
  <section class="flex w-full flex-col items-stretch gap-6 sm:flex-row sm:gap-0" :style="{ minHeight }">
    <!-- padding sits on the inner divs, so it can't skew the ratio -->
    <div class="min-w-0 sm:basis-0" :style="{ flexGrow: ratio }">
      <div class="col-left sm:pr-6"><slot name="left" /></div>
    </div>
    <div class="h-px shrink-0 bg-lightest sm:h-auto sm:w-px" />
    <div class="min-w-0 sm:basis-0" :style="{ flexGrow: 1 }">
      <div class="col-left sm:pl-6"><slot name="right" /></div>
    </div>
  </section>
</template>
