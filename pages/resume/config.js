// tunable settings for /resume
export default {
  home: '/', // https://spencermountain.dev/
  pdf: '/resume/spencer-kelly-resume.pdf',
  pdfName: 'spencer-kelly-resume.pdf',

  // -- paper --
  page: 'A4',
  pageHeight: '297mm', // A4 is 210 x 297mm
  // print margin, repeated on every sheet. 12mm is near the low end of what's safe to print
  margin: { y: '12mm', x: '14mm' },
  // card padding on screen - tighter than the print margin
  pad: { y: '1.25rem', x: '1.5rem' },

  // -- two-column section: left column is `ratio` times wider than the right (golden ratio) --
  split: { ratio: 1.618, minHeight: '720px' }

  // -- timeline: labels under the bar, centred on a date --
  // marks: [{ date: '2016-07', label: 'turned 30' }]
}
