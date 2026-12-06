<script setup>
// the years each pass a top-margin class (mt-16...). it's dropped: the spacing between sections is set in Fold.vue
defineOptions({ inheritAttrs: false })
</script>

<template>
  <!-- one year's column: centred, 800px max (the same as the resume card). the heading + card come from Year.vue -->
  <div class="mx-auto w-full max-w-[800px]">
    <slot />
  </div>
</template>
