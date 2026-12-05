// machine-readable exports of ../data.js:
//  - JSON Resume v1 (https://jsonresume.org/schema) - embedded in the pdf + served as resume.json
//  - schema.org ProfilePage > Person (+ the open-source projects) as JSON-LD - in the page <head> + embedded in the pdf
// relative imports only: scripts/generate.js runs this in node too
import { basics, keywords, work, bullets, projects, ai, tech } from '../data.js'

// which date field each JSON Resume section uses
const dateField = { awards: 'date', publications: 'releaseDate', education: 'endDate', projects: 'startDate' }

export const toJsonResume = () => {
  const { intro, ...b } = basics
  const out = { $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json', basics: b, work }
  out.skills = [{ name: 'Technologies', keywords: tech }]
  out.projects = projects.map((p) => ({
    name: p.name,
    url: p.url,
    startDate: String(p.since),
    highlights: [`${p.stars} GitHub stars`, `${p.contributors} contributors`, `${p.releases} npm releases`]
  }))
  // the top bullets + the ai list, each filed under its `section`
  for (const h of [...bullets, ...ai].filter((h) => h.section)) {
    const item = { ...h.json }
    if (h.year) item[dateField[h.section]] = String(h.year)
    if (h.link) item.url = h.link
    ;(out[h.section] ||= []).push(item)
  }
  out.meta = { canonical: new URL('/resume/resume.json', basics.url).href, version: 'v1.0.0', lastModified: new Date().toISOString() }
  return out
}

const org = (name, url) => ({ '@type': 'Organization', name, url })
const page = new URL('/resume/', basics.url).href
const me = { '@id': `${page}#person` } // points at the Person below

const toPerson = (r) => ({
  '@type': 'Person',
  ...me,
  name: basics.name,
  jobTitle: basics.label,
  hasOccupation: { '@type': 'Occupation', name: basics.label },
  description: basics.summary,
  email: `mailto:${basics.email}`,
  url: basics.url,
  address: { '@type': 'PostalAddress', addressLocality: basics.location.city, addressRegion: basics.location.region, addressCountry: basics.location.countryCode },
  sameAs: basics.profiles.map((p) => p.url),
  knowsAbout: [...new Set([...keywords, ...tech])],
  knowsLanguage: 'en',
  // schema.org 'Role' pattern - lets an employer carry start/end dates
  worksFor: work.map((w) => ({
    '@type': 'EmployeeRole',
    roleName: w.position || w.summary,
    description: w.summary,
    startDate: w.startDate,
    endDate: w.endDate,
    worksFor: org(w.name, w.url)
  })),
  alumniOf: (r.education || []).map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
  award: (r.awards || []).map((a) => (a.date ? `${a.title} (${a.date})` : a.title)),
  subjectOf: (r.publications || []).map((p) => ({ '@type': 'CreativeWork', name: p.name, url: p.url, datePublished: p.releaseDate, publisher: p.publisher && org(p.publisher) }))
})

// one graph: the page, the person it's about, and the projects they wrote
export const toJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'ProfilePage', '@id': page, url: page, name: `${basics.name} - Resume`, inLanguage: 'en', dateModified: new Date().toISOString().slice(0, 10), mainEntity: me },
    toPerson(toJsonResume()),
    ...projects.map((p) => ({ '@type': 'SoftwareSourceCode', name: p.name, url: p.url, codeRepository: p.url, dateCreated: String(p.since), author: me }))
  ]
})
