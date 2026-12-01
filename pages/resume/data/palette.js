// the colour bar under the photo. colours draw left-to-right in this order
export const colors = [
  { hex: '#F79255', name: 'orange' },
  { hex: '#FCD1A2', name: 'peach' },
  { hex: '#1C75A0', name: 'blue' },
  { hex: '#7DCFB6', name: 'mint' },
  { hex: '#64ADCA', name: 'light-blue' }
  // { hex: '#1C4E88', name: 'navy' }
]

// colour for the nth item in a list (work history dots, timeline bars), repeating when it runs out
export const colorAt = (i) => colors[i % colors.length].hex

// each size is this fraction of the next larger one (1 / golden ratio)
export const ratio = 0.618

// which size each colour gets, in the same order as `colors`. lowest number is the widest.
// shuffle these to rearrange the bar. adding or removing colours is fine - only the order of the numbers matters
export const sizes = [2, 4, 1, 0, 3]
