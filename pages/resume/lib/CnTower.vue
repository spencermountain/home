<script setup>
// size: the tower's height - a number of px (18) or any css length ('1.2em' scales with the text around it)
const props = defineProps({ size: { type: [Number, String], default: '1.2em' } })
const height = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <!-- the CN Tower. the viewBox is cropped to the tower itself (it's a quarter as wide as it is tall), so it sits tight against text.
       width follows from the height. add `inline` to set it in a line of text -->
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="24 0 16 64" :style="{ height, width: 'auto' }" aria-hidden="true">
    <polygon
      points="32.17,2 32.57,4.33 32.59,4.33 32.78,6.67 32.75,6.67 33,9 31,9 31.25,6.67 31.22,6.67 31.41,4.33 31.43,4.33 31.82,2"
      fill="#b2b2b2"
    />
    <polygon points="33.04,11.2 33.3,15 30.7,15 30.96,11.2" fill="#b2b2b2" />
    <polygon points="33.33,9 33.9,9.55 33.9,10.54 33.14,11.2 30.86,11.2 30.1,10.54 30.1,9.55 30.67,9" fill="#939393" />
    <polygon
      points="33.6,22 33.76,26 33.98,30 34.21,34 34.47,38 34.73,42 35.01,46 35.29,50 35.59,54 35.89,58 36.2,62 27.8,62 28.11,58 28.41,54 28.71,50 28.99,46 29.27,42 29.53,38 29.79,34 30.02,30 30.24,26 30.4,22"
      fill="#b2b2b2"
    />
    <polygon
      points="32.48,22 32.53,26 32.59,30 32.66,34 32.74,38 32.82,42 32.9,46 32.99,50 33.08,54 33.17,58 33.26,62 30.74,62 30.83,58 30.92,54 31.01,50 31.1,46 31.18,42 31.26,38 31.34,34 31.41,30 31.47,26 31.52,22"
      fill="#cdcdcd"
    />
    <polygon
      points="38.58,18.85 38.79,19.8 38.02,20.8 36.34,21.62 34.38,22 29.62,22 27.66,21.62 25.98,20.8 25.21,19.8 25.42,18.85"
      fill="#cdcdcd"
    />
    <polygon
      points="35.5,15 35.5,15.77 38.44,16.16 39,16.93 39,18.85 25,18.85 25,16.93 25.56,16.16 28.5,15.77 28.5,15"
      fill="#939393"
    />
    <polygon points="39,17.31 39,18.16 25,18.16 25,17.31" fill="#b2b2b2" />
  </svg>
</template>
