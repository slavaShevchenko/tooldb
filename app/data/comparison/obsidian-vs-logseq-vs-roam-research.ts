import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['obsidian', 'logseq', 'roamresearch'] as const

export const obsidianVsLogseqVsRoamResearch: ComparisonPageData = {
  slug: 'obsidian-vs-logseq-vs-roam-research',
  title: 'Obsidian vs Logseq vs Roam Research',
  description: 'Compare Obsidian, Logseq and Roam Research for notes that resurface across interviews, projects and daily journals.',
  category: ['productivity'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Obsidian', url: 'https://obsidian.md/' },
    { label: 'Logseq', url: 'https://docs.logseq.com' },
    { label: 'Roam Research', url: 'https://roamresearch.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Choose a unit of reuse, such as a file, an outline block or a connection between topics.',
  },

  textOverview: {
    title: 'Finding an idea six months later',
    paragraphs: [
      'An interview quote supports two articles. You want the original wording, its surrounding context and a way to see where you reused it without maintaining three independent copies.',
      'In Obsidian, start from the interview file and link it to each draft. In Logseq, make the quotation a block with its source nearby. In Roam Research, follow the references back from the draft to the original conversation. Compare how easily a second writer can recover the question that came just before the answer.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'The right retrieval method depends on whether you remember a phrase, a date or a connection to another idea.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'obsidian': 'Local notes',
          'logseq': 'Outline',
          'roamresearch': 'Networked notes',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'obsidian': 'Linked file',
          'logseq': 'Block reference',
          'roamresearch': 'Connected pages',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'obsidian',
      pros: ['Keep the note available alongside ordinary files'],
      cons: ['Cross-device changes need a sync plan'],
    },
    {
      slug: 'logseq',
      pros: ['Reuse a small passage within a hierarchy'],
      cons: ['A fragment can lose parent context'],
    },
    {
      slug: 'roamresearch',
      pros: ['Follow an idea across several topics'],
      cons: ['Dense connections can be difficult to navigate'],
    },
  ],

  textOverall: {
    title: 'A correction from the interviewee',
    paragraphs: [
      'Change a mistaken date at the source. Check both articles, export the notes and open the result outside the app. Inspect links and surrounding paragraphs as well as plain text.',
      'Correct a name in the original note. Inspect both drafts, including any text you copied by hand. A reference can point to the latest wording while an exported draft retains the error. Decide where corrections should be logged before publication.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Obsidian for file ownership, Logseq for outline-based reuse and Roam for exploring connections across a longer research project.',
  },
}
