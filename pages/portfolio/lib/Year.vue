<script setup>
import Fold from './Fold.vue'
import config from '../config.js'

// one year of the portfolio: a linkable, foldable heading, with its content in a card below
const props = defineProps({ id: { type: String, required: true } })
const open = +props.id >= config.openFrom
// my age that year, shown beside the heading
const age = `(${props.id - config.born} years old)`
</script>

<template>
  <Fold :id="id" :title="id" :note="age" :open="open">
    <!-- the shared card (as on /resume) -->
    <Card class="portfolio-content text-left text-black [overflow-wrap:anywhere]">
      <div class="w-full min-w-0"><slot /></div>
    </Card>
  </Fold>
</template>

<style scoped>
/* Let nested flex items shrink without clipping their contents. */
.portfolio-content :deep(div),
.portfolio-content :deep(a) {
  min-width: 0;
  max-width: 100%;
}

/* Videos still use horizontal margins; images use wrapper padding. */
.portfolio-content :deep(video) {
  max-width: calc(100% - 40px);
  height: auto;
}
</style>
