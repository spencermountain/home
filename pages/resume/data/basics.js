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
export const keywords = ['NLP', 'natural language processing', 'JavaScript', 'open source', 'data visualization', 'compromise']
