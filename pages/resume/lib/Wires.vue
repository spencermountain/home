<script setup>
// swooping lines between workplaces + the projects used there: from the middle of a workplace's right edge to the middle of each project's left edge,
// so the whole curve is visible in the space between the columns.
// sits behind the columns: it finds `[data-job]` + `[data-repo]` elements inside its parent, which must be `relative`.
// lines: [[workplace name, project name], ...] to draw - empty for none
const props = defineProps({ lines: { type: Array, default: () => [] } })

// -- tunables --
// how see-through the lines are (they are the light blue, --color-sky)
const opacity = 0.45 // matches the outline of a highlighted workplace (lib/Work.vue)
const bend = 0.5 // how far along the way across the curve turns: 0.5 is a symmetric s-curve, like a sankey link

const svg = ref(null)
const paths = ref([]) // kept after the hover ends, so the lines can fade out

// a point on an element's left or right edge, half-way up it, in the svg's own coordinates
const edge = (el, box, side) => {
  const r = el.getBoundingClientRect()
  return [r[side] - box.left, r.top + r.height / 2 - box.top]
}
// a sankey-style link a -> b: leaves + arrives horizontally, swooping between the two heights
const swoop = ([ax, ay], [bx, by]) => {
  const mx = ax + (bx - ax) * bend
  return `M${ax} ${ay}C${mx} ${ay} ${mx} ${by} ${bx} ${by}`
}

watch(
  () => props.lines,
  (lines) => {
    if (!lines.length) return
    const root = svg.value.parentElement
    const box = svg.value.getBoundingClientRect()
    const find = (attr, name) => root.querySelector(`[data-${attr}="${name}"]`)
    paths.value = lines
      .map(([job, repo]) => [find('job', job), find('repo', repo)])
      .filter(([a, b]) => a && b)
      .map(([a, b]) => swoop(edge(a, box, 'right'), edge(b, box, 'left')))
  }
)
</script>

<template>
  <!-- only where the two columns sit side by side: not on phones (stacked) or in print -->
  <svg
    ref="svg"
    class="pointer-events-none absolute inset-0 hidden size-full overflow-visible transition-opacity duration-150 sm:block print:hidden"
    :class="lines.length ? 'opacity-100' : 'opacity-0'"
    aria-hidden="true"
  >
    <path v-for="d in paths" :key="d" :d="d" fill="none" stroke="var(--color-sky)" :stroke-opacity="opacity" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
