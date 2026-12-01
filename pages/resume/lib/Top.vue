<script setup>
import headshot from '~/assets/headshot-small.webp'
import strip from '~/assets/color-strip.png'

defineProps({ email: String })
</script>

<template>
  <!-- top of the resume: a narrow photo column on the left, info (default slot) filling the rest -->
  <header class="flex w-full flex-wrap items-start gap-6">
    <!-- photo, colour strip + email, all one width -->
    <div class="col-left w-[150px] shrink-0 gap-2">
      <img :src="headshot" alt="Spencer Kelly" width="150" height="150" class="aspect-square w-full rounded-lg object-cover" />
      <img :src="strip" alt="" class="w-full" />
      <a :href="`mailto:${email}`" class="text-xs">{{ email }}</a>
    </div>
    <!-- basis is the info's minimum width: under 400px it wraps below the photo, then shrinks freely -->
    <div class="col-left min-w-0 flex-1 basis-[400px] gap-4">
      <slot />
    </div>
  </header>
</template>
