import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['mixpanel', 'amplitude', 'heap'] as const

export const mixpanelVsAmplitudeVsHeap: ComparisonPageData = {
  slug: 'mixpanel-vs-amplitude-vs-heap',
  title: 'Mixpanel vs Amplitude vs Heap',
  description: 'Compare Mixpanel, Amplitude and Heap when a redesign changes the buttons people click but leaves the business outcome intact.',
  category: ['analytics'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Mixpanel', url: 'https://docs.mixpanel.com/docs/reports' },
    { label: 'Amplitude', url: 'https://amplitude.com/docs/analytics/search' },
    { label: 'Heap', url: 'https://www.heap.io/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Choose an outcome that survives changes to the interface and can be verified against a saved record.',
  },

  textOverview: {
    title: 'Did activation really improve?',
    paragraphs: [
      'Renaming “Create” to “Start a project” can break a report based on button text. Define activation as a saved project before comparing two versions.',
      'Define success as the first saved project and draw the path to it in Mixpanel. In Amplitude, follow the people who reached that point into the next week. With Heap, investigate which earlier interactions you can reconstruct from existing data when a new question comes up.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Keep the definition of activation and the time allowed to reach it constant across both cohorts.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'mixpanel': 'Funnels',
          'amplitude': 'Cohorts',
          'heap': 'Automatic capture',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'mixpanel': 'Signup to first project',
          'amplitude': 'New accounts by week',
          'heap': 'Interaction history',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'mixpanel',
      pros: ['Measure where users leave a sequence'],
      cons: ['Event definitions can change between releases'],
    },
    {
      slug: 'amplitude',
      pros: ['Compare later behavior across signup groups'],
      cons: ['Recent cohorts have less time to convert'],
    },
    {
      slug: 'heap',
      pros: ['Investigate actions outside an initial tracking plan'],
      cons: ['A captured click may represent several intentions'],
    },
  ],

  textOverall: {
    title: 'Give the redesign a fair comparison',
    paragraphs: [
      'Use a test account that clicks twice, fails validation and saves once. Repeat on the old interface. Confirm that both reports show one activated account.',
      'Take a week on either side of the change and compare saved project IDs with the analytics totals. Check accounts that created two projects. A count of projects and a count of successful users will diverge as soon as someone comes back.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Mixpanel suits a defined funnel, Amplitude suits cohort follow-up and Heap is worth exploring for historical interactions. Keep the saved-project event stable across redesigns.',
  },
}
