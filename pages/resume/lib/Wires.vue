<script setup>
// swooping lines from the hovered workplace to the projects used there: from the middle of the workplace's right edge to the middle of each project's left edge,
// so the whole curve is visible in the space between the columns.
// sits behind the columns: it finds `[data-job]` + `[data-repo]` elements inside its parent, which must be `relative`.
// from: a workplace name (or null). to: names of its projects
const props = defineProps({ from: String, to: Array })

// -- tunables --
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
  () => props.from,
  (name) => {
    if (!name) return
    const root = svg.value.parentElement
    const box = svg.value.getBoundingClientRect()
    const job = root.querySelector(`[data-job="${name}"]`)
    const repos = (props.to || []).map((r) => root.querySelector(`[data-repo="${r}"]`)).filter(Boolean)
    paths.value = job ? repos.map((r) => swoop(edge(job, box, 'right'), edge(r, box, 'left'))) : []
  }
)
</script>

<template>
  <!-- only where the two columns sit side by side: not on phones (stacked) or in print -->
  <svg
    ref="svg"
    class="pointer-events-none absolute inset-0 hidden size-full overflow-visible transition-opacity duration-150 sm:block print:hidden"
    :class="from ? 'opacity-100' : 'opacity-0'"
    aria-hidden="true"
  >
    <path v-for="d in paths" :key="d" :d="d" fill="none" stroke="var(--color-sky)" stroke-opacity="0.7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
