// tunable settings for /portfolio
export default {
  // birth year, for the age beside each year's heading
  born: 1986,
  // years before this one start folded shut. 2012 (the first year) = everything open
  openFrom: 2020,
  // max height of the citations card, before its list scrolls
  citationsHeight: '400px',
  // the colour bar under the profile photo. the same idea as the resume's, with its own palette
  strip: {
    colors: ['#335799', '#6699cc', '#f2c0bb', '#6accb2'],
    // which size each colour gets, in the same order as `colors`. lowest number is the widest. only the order of the numbers matters
    sizes: [1, 0, 2, 3],
    // each size is this fraction of the next larger one
    ratio: 0.7
  }
}
