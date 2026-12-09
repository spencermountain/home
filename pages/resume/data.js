// all of the resume's content, in one place: who, bullets, work, projects, ai list, pictures + colours.
// plain data only (no imports), so lib/schema.js + scripts/generate.js can read it in node too

// -- who --
// who + where. shaped like JSON Resume `basics` (https://jsonresume.org/schema), so lib/schema.js can export it as-is
export const basics = {
  name: 'Spencer Kelly',
  label: 'Software developer, AI',
  email: 'spencermountain@gmail.com',
  url: 'https://spencermountain.dev/portfolio',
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
    job: 'State.com',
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
// `position` is the job title: shown before the description, on the same line. resume parsers (workday...) expect one per job
export const work = [
  {
    name: 'City of Toronto',
    url: 'https://www.toronto.ca/services-payments/streets-parking-transportation/road-safety/big-data-innovation-team/',
    position: 'Data Science',
    startDate: '2024-03',
    endDate: '2026-09',
    description: 'Transportation analytics',
    summary: 'Traffic volume and collision pattern analysis'
  },
  {
    name: 'Fluent',
    url: 'https://www.fluent.co/',
    position: 'Data Science',
    startDate: '2021-04',
    endDate: '2023-10',
    description: 'Language-Learning',
    summary: 'Inline webpage modification'
  },
  {
    name: 'MBI Health',
    url: 'https://mbihealthcaretechnologies.com/',
    position: 'Data Science',
    startDate: '2019-07',
    endDate: '2021-03',
    description: 'Clinical Records',
    summary: 'Medical transcript and diagnosis parser'
  },
  // {
  //   name: 'Venngage',
  //   url: 'https://venngage.com/',
  //   position: '',
  //   startDate: '2019-02',
  //   endDate: '2019-08',
  //   description: 'Infographics startup',
  //   summary: 'Constraint-based layout system for automated design'
  // },
  {
    name: 'Small Wins',
    url: 'https://www.linkedin.com/company/-begin/home/',
    position: 'Full Stack',
    startDate: '2017-12',
    endDate: '2019-04',
    description: 'Calendar Startup',
    summary: 'Chat interface / Desktop app'
  },
  {
    name: 'Govinvest',
    url: 'https://govinvest.com/',
    position: 'Full Stack',
    startDate: '2015-10',
    endDate: '2017-07',
    description: 'Financial Modeling',
    summary: 'American Municipal pension liabilities'
  },
  // {
  //   name: 'KMStandards',
  //   url: 'https://www.linkedin.com/company/contractstandards/home/',
  //   position: '',
  //   startDate: '2015-07',
  //   endDate: '2016-01',
  //   description: 'Legal contract analysis',
  //   summary: 'Parsing and interpretation of legal clauses'
  // },
  {
    name: 'State.com',
    url: 'https://en.wikipedia.org/wiki/State_(website)',
    position: 'Full Stack',
    startDate: '2010-12',
    endDate: '2015-10',
    description: 'Social Network',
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
// the 'AI:' list, under the projects. `project` links a bullet to a project, for the hover highlights.
// like the top bullets, `section` + `json` feed the machine-readable exports (lib/schema.js)
export const ai = [
  {
    text: 'Cited in Tensorflow paper',
    project: 'compromise',
    year: 2019,
    link: 'https://arxiv.org/abs/1901.05350',
    section: 'publications',
    json: { name: 'compromise cited in a TensorFlow paper', publisher: 'arXiv' }
  },
  {
    text: 'EMNLP 2020 speaker',
    project: 'compromise',
    year: null,
    link: 'https://vimeo.com/496095722',
    section: 'awards',
    json: { title: 'EMNLP 2020 speaker', awarder: 'EMNLP', date: '2020' }
  },
  {
    text: 'Glitch-token affecting GPT-2 and Cohere',
    project: 'wtf_wikipedia',
    year: 2024,
    link: 'https://cohere.com/research/papers/fishing-for-magikarp-automatically-detecting-under-trained-tokens-in-large-language-models-2024-05-08',
    section: 'publications',
    json: { name: 'Glitch-token affecting GPT-2 and Cohere', publisher: 'Cohere' }
  },

  {
    text: 'Microsoft frontier profile',
    project: 'compromise',
    year: 2017,
    link: 'https://devblogs.microsoft.com/frontier-engineering/geocoding-social-conversations-nlp-javascript/',
    section: 'publications',
    json: { name: 'Geocoding social conversations with NLP and JavaScript', publisher: 'Microsoft' }
  },
  {
    text: 'Fine-tuning and toy-models',
    year: 2025,
    link: 'https://huggingface.co/spencermountain',
    section: 'projects',
    json: { name: 'Fine-tuning and toy-models', description: 'Models on Hugging Face' }
  }
]

// -- pictures --
// the pictures above the timeline, three to a row. the web shows them all; the pdf only the first six.
// `image` is a file in assets/images, `alt` describes the picture for screen-readers + search engines (falls back to `text`), `year` shows small after the description, `link` is where a click on it goes (optional).
// `job` (optional) is the name of the workplace it was made at: hovering the picture highlights that workplace, as hovering the workplace itself does
export const gallery = [
  {
    image: 'govinvest.webp',
    job: 'Govinvest',
    alt: 'Bar chart of projected pension assets and liabilities by year, with a trend line',
    text: 'Pension forecasting',
    year: 2016,
    link: 'https://govinvest.com/'
  },
  {
    image: 'i18n.webp',
    job: 'Fluent',
    alt: 'The sentence "the black cat sleeps" in English, French, German and Spanish, with a line joining the word for black in each',
    text: 'Multilingual tagger',
    year: 2022,
    link: 'https://work.spencermountain.dev/compromise/'
  },
  {
    image: 'map-selection.webp',
    job: 'City of Toronto',
    alt: 'Street map of Toronto with a four-sided selection, and the roads inside it highlighted in blue',
    text: 'Road-network UI',
    year: 2025,
    link: 'https://www.toronto.ca/services-payments/streets-parking-transportation/road-safety/big-data-innovation-team/'
  },
  {
    image: 'patent.webp',
    job: 'State.com',
    alt: 'Patent drawing of three linked circular diagrams: a social graph, a function graph and an entity graph',
    text: 'Weird software patent',
    year: 2013,
    link: 'https://patents.google.com/patent/US20150089409A1/en'
  },
  {
    image: 'magicarp.webp',
    alt: 'Code diff of a list of flag emoji and language codes, with one line changed',
    text: 'Glitch-token fix',
    year: 2024,
    link: 'https://cohere.com/research/papers/fishing-for-magikarp-automatically-detecting-under-trained-tokens-in-large-language-models-2024-05-08'
  },
  {
    image: 'graphic-matt.webp',
    alt: 'Flow diagram from housing units to Toronto wards, such as Spadina-Fort York and Toronto Centre',
    text: 'City Hall Watcher',
    year: 2025,
    link: 'https://toronto.cityhallwatcher.com/p/chw196'
  }
]

// which projects were used at each workplace: hovering a workplace highlights them, and hovering a project highlights its workplaces.
// a bullet can join in with `project: 'compromise'` or `job: 'State.com'`, and a picture with `job`. names as in `work` + `projects`
export const uses = {
  'City of Toronto': ['spacetime'],
  Fluent: ['compromise'],
  'MBI Health': ['compromise', 'wtf_wikipedia'],
  'Small Wins': ['compromise', 'spacetime'],
  Govinvest: ['spacetime'],
  'State.com': ['compromise']
}

// technologies i like to use, listed small under the timeline, after a 'Skills:' label. also exported as JSON Resume `skills` + schema.org `knowsAbout`.
// spelled the official way, as resume parsers match skills by exact name
export const tech = [
  'TypeScript',
  'Nodejs',
  'Data Visualization',
  'DuckDB',
  'Rust',
  'Svelte',
  'Vue',
  'D3',
  'Wasm',
  'React',
  'FFmpeg'
]

// -- colours --
// one hex per line. they colour the work history in order (dots + timeline bars), and draw left-to-right in the bar under the photo.
// add, remove or reorder lines freely - blank lines are skipped
// spares: #F79255 (orange)  #B5A9FB (lavender)  #1C4E88 (navy)
export const colors = `
#d38a88
#ffd09d
#287697
#7dcfb6
#61abcf
#eac0be
`
  .split('\n')
  .map((s) => s.trim())
  .filter(Boolean)

// colour for the nth item in a list (work history dots, timeline bars), repeating when it runs out
export const colorAt = (i) => colors[i % colors.length]

// the bar under the photo: each size is this fraction of the next larger one.
// 0.618 is 1 / golden ratio; a little higher keeps the smallest of six colours visible
export const ratio = 0.7

// which size each colour gets, in the same order as `colors`. lowest number is the widest.
// shuffle these to rearrange the bar. adding or removing colours is fine - only the order of the numbers matters
export const sizes = [2, 5, 1, 0, 4, 3]
