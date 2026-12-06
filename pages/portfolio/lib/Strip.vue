<script setup>
// the colour bar under the profile photo. a copy of the resume's (pages/resume/lib/Strip.vue), free to change on its own.
// colors: hex strings, drawn left to right. widths: a percentage for each, same order.
// widths are shares of the bar, so it always fills 100% even if they don't add up to 100
defineProps({ colors: Array, widths: Array })
</script>

<template>
  <!-- a bar of colour segments. the caller sets the corner rounding -->
  <div class="flex h-1.5 w-full overflow-hidden" aria-hidden="true">
    <div v-for="(c, i) in colors" :key="i" :style="{ flex: `${widths[i] ?? 1} 1 0%`, background: c }" />
  </div>
</template>
