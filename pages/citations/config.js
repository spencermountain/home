// tunable settings for /citations
import colors from '~/assets/colors.js'

export default {
  home: '/',
  title: 'Citations',
  intro: 'Academic papers that cite my open-source projects.',
  // dot colour + label for each project
  projects: {
    compromise: { label: 'compromise', color: colors.blue },
    wikipedia: { label: 'wtf_wikipedia', color: colors.sea },
    freebase: { label: 'freebase', color: colors.green },
    simple: { label: 'simple english', color: colors.pink }
  }
}
