import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['runway', 'pika', 'lumiai'] as const

export const runwayVsPikaVsLumaAi: ComparisonPageData = {
  slug: 'runway-vs-pika-vs-luma-ai',
  title: 'Runway vs Pika vs Luma AI',
  description: 'Compare Runway, Pika and Luma by the usable footage in a short product shot and the effort required to revise it.',
  category: ['ai', 'media'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Runway', url: 'https://help.runwayml.com/hc/en-us/articles/37425232841875-Getting-Started-with-Generative-Video' },
    { label: 'Pika', url: 'https://pika.art/' },
    { label: 'Luma AI', url: 'https://lumalabs.ai/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Count footage the editor can use after cropping, cutting and checking the product against the original.',
  },

  textOverview: {
    title: 'How many seconds can you actually use?',
    paragraphs: [
      'A generated clip looks convincing until a hand turns the bottle and the label changes. For an editor, the useful length ends at that frame.',
      'A director using Runway could explore how far the camera moves before the product changes shape. Pika is worth trying when the transformation itself is the point of the shot. For Luma, bring the neighboring shots into the review and watch for a jump in perspective at the cut.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Judge an output by the portion that survives editing. An attractive opening frame can hide a poor ending.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'runway': 'Video generation',
          'pika': 'Product effects',
          'lumiai': 'Creative production',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'runway': 'Reference shot',
          'pika': 'Short reveal',
          'lumiai': 'Brand sequence',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'runway',
      pros: ['Explore a moving version of a still'],
      cons: ['Motion can alter object details'],
    },
    {
      slug: 'pika',
      pros: ['Try a stylized product treatment'],
      cons: ['An effect can distract from the item'],
    },
    {
      slug: 'lumiai',
      pros: ['Develop related stills and video together'],
      cons: ['Visual consistency still needs review'],
    },
  ],

  textOverall: {
    title: 'The edit decides which take works',
    paragraphs: [
      'Start with the same original still and allow three attempts. Mark the longest clean segment of each take. Divide total generation spend by usable seconds, including rejected drafts.',
      'Put a time marker on the first frame where the label changes. A clean second and a half may be enough for a cutaway. Divide the cost of the whole batch by the number of seconds the editor actually keeps.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Pika for a deliberate effect, Runway for controlled shot exploration and Luma for a sequence with related assets. Use filmed inserts if label accuracy is essential.',
  },
}
