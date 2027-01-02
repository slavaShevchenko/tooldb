import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['opusclip', 'vizard', 'munch'] as const

export const opusclipVsVizardVsMunch: ComparisonPageData = {
  slug: 'opusclip-vs-vizard-vs-munch',
  title: 'OpusClip vs Vizard vs Munch',
  description: 'Compare OpusClip, Vizard and Munch when a long interview needs to become several short social posts.',
  category: ['ai', 'media'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'OpusClip', url: 'https://www.opus.pro/' },
    { label: 'Vizard', url: 'https://vizard.ai/' },
    { label: 'Munch', url: 'https://www.munchstudio.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A strong excerpt should make sense to a viewer who has never heard the question or seen the rest of the interview.',
  },

  textOverview: {
    title: 'Which short clip tells the whole story?',
    paragraphs: [
      '“I\'d never recommend it” makes a striking opening. If the speaker finishes with “without training,” cutting early changes the meaning. Editorial review should start with the transcript.',
      'In Vizard, start from a phrase in the transcript and look for the question that prompted it. In OpusClip, watch the crop when the speaker gestures toward a slide. In Munch, compare several proposed posts together. A calendar full of variations on one remark can look productive while missing the substance of the interview.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A speaker’s qualification may fall just outside an automatically selected highlight. Read the transcript around both cuts.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'opusclip': 'Vertical editing',
          'vizard': 'Clip selection',
          'munch': 'Social production',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'opusclip': 'Reframed interview',
          'vizard': 'Interview excerpt',
          'munch': 'Post package',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'opusclip',
      pros: ['Pair captions with a new crop'],
      cons: ['Two speakers may compete for the frame'],
    },
    {
      slug: 'vizard',
      pros: ['Find possible short sections in long footage'],
      cons: ['A selected excerpt can lose the question'],
    },
    {
      slug: 'munch',
      pros: ['Plan content around the publishing schedule'],
      cons: ['Confirm support for your source format before uploading a library'],
    },
  ],

  textOverall: {
    title: 'What a viewer hears first',
    paragraphs: [
      'Choose an interview with overlapping speakers and a chart. Count only clips that preserve the answer, spell the names correctly and leave key figures visible behind captions.',
      'Play the excerpt to a colleague who missed the recording. Ask what position the speaker took. If the answer changes after hearing the previous sentence, move the cut even if that makes the opening less dramatic.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Test OpusClip for reframing, Vizard for finding excerpts and Munch for a wider social calendar. Compare the minutes spent repairing each approved post.',
  },
}
