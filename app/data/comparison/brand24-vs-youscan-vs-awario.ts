import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['brand24', 'youscan', 'awario'] as const

export const brand24VsYouscanVsAwario: ComparisonPageData = {
  slug: 'brand24-vs-youscan-vs-awario',
  title: 'Brand24 vs YouScan vs Awario',
  description: 'Compare Brand24, YouScan and Awario by checking a brand name that also appears in everyday language.',
  category: ['marketing', 'analytics'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Brand24', url: 'https://brand24.com/' },
    { label: 'YouScan', url: 'https://youscan.io/' },
    { label: 'Awario', url: 'https://awario.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A name, a logo and a product photograph leave different clues. Match the search method to the evidence customers actually share.',
  },

  textOverview: {
    title: 'Which mentions go missing?',
    paragraphs: [
      'Imagine a drink called Orchard. An orchard photograph could be irrelevant, yet a photo of the bottle may have no caption at all.',
      'For a small brand, a search that finds every mention of a common name can create more work than a manual search. For a sponsor measuring exposure at a race, a search that only finds the brand name in a caption can miss the most important photographs. Decide which kind of mistake would change the business decision.',
      'YouScan is particularly relevant when the image itself carries the signal. Try a clearly visible logo, a partly obscured bottle and a lookalike from another brand. Brand24 is worth comparing for tracking written references and reviewing the discussion around a launch. Awario is useful to examine when the main task is refining a set of terms and exclusions for recurring alerts.',
      'The useful result is a collection a person can review. Some sources may be inaccessible, some posts may disappear and several accounts can repeat the same text. Keep a small set of public examples that you know should appear and note the time between publication and detection. A delayed result can be acceptable for research and nearly useless for a same-day response.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Check what happens when the only reference to your product is a logo in an image or a misspelled name.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'brand24': 'Sentiment',
          'youscan': 'Visual listening',
          'awario': 'Keyword alerts',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'brand24': 'Reaction to a launch',
          'youscan': 'Product image',
          'awario': 'Name and exclusions',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'brand24',
      pros: ['Group positive and negative responses'],
      cons: ['Context can reverse the apparent meaning'],
    },
    {
      slug: 'youscan',
      pros: ['Investigate posts with visual clues'],
      cons: ['Similar packaging needs review'],
    },
    {
      slug: 'awario',
      pros: ['Refine a noisy search query'],
      cons: ['Strict exclusions can hide real complaints'],
    },
  ],

  textOverall: {
    title: 'Measure missed items and wasted reading',
    paragraphs: [
      'Label twenty examples before setting filters. Include misspellings, image-only references and unrelated fruit sellers. Calculate how many valid references each search misses.',
      'Suppose ten of your examples are real customer references. A tool finds eight and returns another eight irrelevant results. It has found 80 percent of the relevant examples, but only half the items a person reads are useful. A narrower query that finds seven relevant items and one false match could be the better daily alert.',
      'Keep separate searches for the support team and the analyst preparing a campaign review. Support can prioritize messages that require a reply. The analyst can accept a larger review queue to investigate indirect and visual references.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'YouScan is worth testing for visual references, Brand24 for reaction analysis and Awario for a text alert you expect to refine often.',
  },
}
