// all of the resume's content, in one place: who, bullets, work, projects, ai list, pictures + colours.
// plain data only (no imports), so lib/schema.js + scripts/generate.js can read it in node too

// -- who --
// who + where. shaped like JSON Resume `basics` (https://jsonresume.org/schema), so lib/schema.js can export it as-is
export const basics = {
  name: 'Spencer Kelly',
  label: 'Software developer, AI',
  email: 'spencermountain@gmail.com',
  url: 'https://spencermountain.dev',
  location: { city: 'Toronto', region: 'Ontario', countryCode: 'CA', country: 'Canada' },
  // summary is plain text for machines; `intro` is the on-page version with a link
  summary: 'Author of compromise, popular open-source NLP library',
  intro: {
    pre: 'reluctant author of open-source library ',
    link: 'nlp-compromise',
    url: 'https://github.com/spencermountain/compromise/',
    post: '.'
  },
  profiles: [
    { network: 'Portfolio', username: 'spencermountain', url: 'https://spencermountain.dev/' },
    { network: 'GitHub', username: 'spencermountain', url: 'https://github.com/spencermountain/' },
    { network: 'LinkedIn', username: 'spencermountain', url: 'https://www.linkedin.com/in/spencermountain/' }
  ]
}

// for pdf/html metadata
export const keywords = [
  'NLP',
  'natural language processing',
  'JavaScript',
  'open source',
  'data visualization',
  'compromise'
]

// -- top bullets --
// short bullet-points under the intro. shown in two columns, filling left-to-right.
// `text`, `year` + `link` (optional) are shown on the page. `link`, `section` + `json` feed the machine-readable exports
// (lib/schema.js): `section` is the JSON Resume section, `json` the fields it wants there
export const bullets = [
  // {
  //   text: 'EMNLP speaker',
  //   year: 2020,
  //   link: 'https://vimeo.com/496095722',
  //   section: 'awards',
  //   json: { title: 'EMNLP speaker', awarder: 'EMNLP' }
  // },
  {
    text: 'City-Hall Watcher contributor',
    year: 2022,
    link: 'https://toronto.cityhallwatcher.com/p/chw196',
    section: 'publications',
    json: { name: 'A Gehry in every ward', publisher: 'City Hall Watcher' }
  },
  {
    pre: '(some) ',
    text: 'Grad-school CS Queen’s',
    year: 2013,
    section: 'education',
    json: { institution: 'Queen’s University', area: 'Computer Science', studyType: 'Graduate studies (1 year)' }
  },
  // {
  //   text: 'Software patent',
  //   year: 2013,
  //   link: 'https://patents.google.com/patent/US20150089409A1/en',
  //   section: 'publications',
  //   json: { name: 'Software patent US20150089409A1 - word-sense classification technique', publisher: 'USPTO' }
  // },

  {
    text: 'UnlockLondon winner',
    year: 2012,
    section: 'awards',
    json: { title: 'UnlockLondon hackathon winner', awarder: 'UnlockLondon' }
  },
  {
    text: 'Webby Nominee',
    year: 2015,
    link: 'https://winners.webbyawards.com/2015/websites-and-mobile-sites/general-websites-and-mobile-sites/community/159240/state',
    section: 'awards',
    json: { title: 'Webby Award nomination (State.com)', awarder: 'The Webby Awards' }
  }
  // {
  //   text: 'Profiled by Microsoft',
  //   year: 2017,
  //   link: 'https://devblogs.microsoft.com/frontier-engineering/geocoding-social-conversations-nlp-javascript/',
  //   section: 'publications',
  //   json: { name: 'Geocoding social conversations with NLP and JavaScript', publisher: 'Microsoft' }
  // }
]

// -- work history --
// jobs, newest first. the order sets each one's colour (see colorAt)
export const work = [
  {
    name: 'City of Toronto',
    url: 'https://www.toronto.ca/services-payments/streets-parking-transportation/road-safety/big-data-innovation-team/',
    startDate: '2024-03',
    endDate: '2026-09',
    description: 'Transportation analytics',
    summary: 'Traffic volume and collision pattern analysis'
  },
  {
    name: 'Fluent',
    url: 'https://www.fluent.co/',
    startDate: '2021-04',
    endDate: '2023-10',
    description: 'Language-learning startup',
    summary: 'Inline webpage modification'
  },
  {
    name: 'MBI Health',
    url: 'https://mbihealthcaretechnologies.com/',
    startDate: '2019-07',
    endDate: '2021-03',
    description: 'Clinical record analysis',
    summary: 'Medical transcript and diagnosis parser'
  },
  // {
  //   name: 'Venngage',
  //   url: 'https://venngage.com/',
  //   startDate: '2019-02',
  //   endDate: '2019-08',
  //   description: 'Infographics startup',
  //   summary: 'Constraint-based layout system for automated design'
  // },
  {
    name: 'Small Wins',
    url: 'https://www.linkedin.com/company/-begin/home/',
    startDate: '2017-12',
    endDate: '2019-04',
    description: 'Calendar startup',
    summary: 'Chat interface / Desktop app'
  },
  {
    name: 'Govinvest',
    url: 'https://govinvest.com/',
    startDate: '2015-10',
    endDate: '2017-07',
    description: 'Financial modeling',
    summary: 'American Municipal pension liabilities'
  },
  // {
  //   name: 'KMStandards',
  //   url: 'https://www.linkedin.com/company/contractstandards/home/',
  //   startDate: '2015-07',
  //   endDate: '2016-01',
  //   description: 'Legal contract analysis',
  //   summary: 'Parsing and interpretation of legal clauses'
  // },
  {
    name: 'State.com',
    url: 'https://en.wikipedia.org/wiki/State_(website)',
    startDate: '2010-12',
    endDate: '2015-10',
    description: 'Social network',
    summary: 'Wikipedia + Wordnet integration'
  }
]

// -- projects --
// open-source projects. stars + contributors from the github api, releases = versions published to npm, dec 2026.
// contributors includes anonymous commit authors (not shown on the card)
export const projects = [
  {
    name: 'compromise',
    url: 'https://github.com/spencermountain/compromise',
    stars: 12174,
    contributors: 140,
    releases: 180,
    since: 2011
  },
  {
    name: 'spacetime',
    url: 'https://github.com/spencermountain/spacetime',
    stars: 4103,
    contributors: 79,
    releases: 145,
    since: 2017
  },
  {
    name: 'wtf_wikipedia',
    url: 'https://github.com/spencermountain/wtf_wikipedia',
    stars: 860,
    contributors: 83,
    releases: 145,
    since: 2014
  }
]

// -- ai list --
// the 'AI:' list, under the projects
export const ai = [
  { text: 'Cited in Tensorflow.js paper', year: 2019, link: 'https://arxiv.org/abs/1901.05350' },
  { text: 'EMNLP speaker', year: 2020, link: 'https://vimeo.com/496095722' },
  {
    text: 'Glitch-token affecting Cohere and OpenAI',
    year: 2024,
    link: 'https://cohere.com/research/papers/fishing-for-magikarp-automatically-detecting-under-trained-tokens-in-large-language-models-2024-05-08'
  },
  { text: 'Fine-tuning and toy-models', year: 2026, link: 'https://huggingface.co/spencermountain' },

  {
    text: 'Microsoft frontier-engineering profile',
    year: 2017,
    link: 'https://devblogs.microsoft.com/frontier-engineering/geocoding-social-conversations-nlp-javascript/',
    json: { name: 'Geocoding social conversations with NLP and JavaScript', publisher: 'Microsoft' }
  }
]

// -- pictures --
// the pictures above the timeline, three to a row. the web shows them all; the pdf only the first row.
// `image` is a file in assets/images, `year` shows small after the description, `link` is where a click on it goes (optional)
export const gallery = [
  { image: 'govinvest.webp', text: 'Pension forecasting', year: 2016, link: 'https://govinvest.com/' },
  { image: 'i18n.webp', text: 'Multilingual tagger', year: 2022, link: 'https://work.spencermountain.dev/compromise/' },
  {
    image: 'map-selection.webp',
    text: 'Road-network UI',
    year: 2025,
    link: 'https://www.toronto.ca/services-payments/streets-parking-transportation/road-safety/big-data-innovation-team/'
  },
  {
    image: 'patent.webp',
    text: 'Weird software patent',
    year: 2013,
    link: 'https://patents.google.com/patent/US20150089409A1/en'
  },
  {
    image: 'magicarp.webp',
    text: 'Glitch-token fix',
    year: 2024,
    link: 'https://cohere.com/research/papers/fishing-for-magikarp-automatically-detecting-under-trained-tokens-in-large-language-models-2024-05-08'
  },
  {
    image: 'graphic-matt.webp',
    text: 'Graphic-Matt post',
    year: 2025,
    link: 'https://toronto.cityhallwatcher.com/p/chw196'
  }
]

// -- colours --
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
