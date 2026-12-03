// short bullet-points under the intro. shown in two columns, filling left-to-right.
// `text`, `year` + `link` (optional) are shown on the page. `link`, `section` + `json` feed the machine-readable exports
// (lib/schema.js): `section` is the JSON Resume section, `json` the fields it wants there
export default [
  {
    text: 'Webby Nominee',
    year: 2015,
    link: 'https://winners.webbyawards.com/2015/websites-and-mobile-sites/general-websites-and-mobile-sites/community/159240/state',
    section: 'awards',
    json: { title: 'Webby Award nomination (State.com)', awarder: 'The Webby Awards' }
  },
  {
    text: 'EMNLP speaker',
    year: 2020,
    link: 'https://vimeo.com/496095722',
    section: 'awards',
    json: { title: 'EMNLP speaker', awarder: 'EMNLP' }
  },
  {
    text: 'Profiled by Microsoft',
    year: 2017,
    link: 'https://devblogs.microsoft.com/cse/2017/06/06/geocoding-social-conversations-nlp-javascript/',
    section: 'publications',
    json: { name: 'Geocoding social conversations with NLP and JavaScript', publisher: 'Microsoft' }
  },
  {
    text: 'Software patent',
    year: 2013,
    link: 'https://patents.google.com/patent/US20150089409A1/en',
    section: 'publications',
    json: { name: 'Software patent US20150089409A1 - word-sense classification technique', publisher: 'USPTO' }
  },
  {
    text: 'UnlockLondon winner',
    year: 2012,
    section: 'awards',
    json: { title: 'UnlockLondon hackathon winner', awarder: 'UnlockLondon' }
  },
  {
    text: '(some) Grad-school @ Queen’s',
    year: 2013,
    section: 'education',
    json: { institution: 'Queen’s University', area: 'Computer Science', studyType: 'Graduate studies (1 year)' }
  }
]
