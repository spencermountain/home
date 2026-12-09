// tunable settings for /resume and `pnpm pdf`
const filename = 'spencer-kelly-resume.pdf'

export default {
  home: '/', // https://spencermountain.dev/
  lang: 'en-CA',

  // -- pdf output (dirs are relative to the repo root) --
  filename,
  pdf: `/resume/${filename}`, // what the download button fetches
  out: ['public/resume', '.output/public/resume'],

  // -- paper --
  // US Letter: the standard in Canada + the US. `pnpm pdf` + ctrl+p both print on it. `name` is a css @page size, width + height are in mm
  paper: { name: 'Letter', width: 215.9, height: 279.4 },
  // white space around the printed page. it's padding on the card rather than a printer margin,
  // so it survives 'margins: none' and other print settings. 10mm top + bottom is what fits one Letter page - about the least that's safe to print
  margin: { y: '10mm', x: '14mm' },
  // card padding on screen - tighter than the print margin
  pad: { y: '1.25rem', x: '1.5rem' },

  // -- two-column section: left column is `ratio` times wider than the right.
  // 1.618 is the golden ratio; 1.33 once was the least that fit a 360px workplace on the left in print (they are 280px now, so there is slack) --
  // minHeight reserves empty space under the columns. 0 lets the picture row sit right below them
  split: { ratio: 1.33, minHeight: '0px' }

  // -- timeline: labels under the bar, centred on a date --
  // marks: [{ date: '2016-07', label: 'turned 30' }]
}
