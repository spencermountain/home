// shared hover state for the resume: hovering a workplace, project, picture or bullet lights up everything linked to it.
// the links themselves are `uses` in data.js (workplace -> projects), read in both directions
import { uses } from '../data.js'

// every link, as [job, repo] pairs
const links = Object.entries(uses).flatMap(([job, repos]) => repos.map((repo) => [job, repo]))

export const useFocus = () => {
  const hot = ref(null) // what's hovered: { job: name } or { repo: name }, or null
  // what to light up: workplace names, project names + the [job, repo] lines to draw between them
  const focus = computed(() => {
    const h = hot.value
    if (!h) return { jobs: [], repos: [], lines: [] }
    const lines = links.filter(([job, repo]) => (h.job ? job === h.job : repo === h.repo))
    return { jobs: h.job ? [h.job] : lines.map((l) => l[0]), repos: h.repo ? [h.repo] : lines.map((l) => l[1]), lines }
  })
  // hover handlers: pass a name on enter, null on leave
  const job = (name) => (hot.value = name ? { job: name } : null)
  const repo = (name) => (hot.value = name ? { repo: name } : null)
  // a bullet: it may name a workplace (`job`) or a project (`project`), or neither
  const item = (it) => (it?.job ? job(it.job) : repo(it?.project))
  return { focus, job, repo, item }
}
