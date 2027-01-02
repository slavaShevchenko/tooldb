import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['plausible', 'fathomanalytics', 'pirsch'] as const

export const plausibleVsFathomAnalyticsVsPirsch: ComparisonPageData = {
  slug: 'plausible-vs-fathom-analytics-vs-pirsch',
  title: 'Plausible vs Fathom Analytics vs Pirsch',
  description: 'Compare Plausible, Fathom Analytics and Pirsch on measuring confirmed newsletter signups across a landing page and a thank-you page.',
  category: ['analytics'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Plausible', url: 'https://plausible.io/' },
    { label: 'Fathom Analytics', url: 'https://usefathom.com/' },
    { label: 'Pirsch', url: 'https://pirsch.io/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Define the conversion at the point where a reader confirms a subscription. Keep the earlier steps as separate signals.',
  },

  textOverview: {
    title: 'Counting newsletter signups once',
    paragraphs: [
      'Someone clicks twice, reloads the thank-you page and confirms by email on another device. Those actions could describe one signup, several page views and no reliable cross-device identity.',
      'Set a goal in Plausible for the confirmation step. In Fathom, decide whether assigning a value to that event would change a campaign decision. In Pirsch, separate visitors by the links they followed. A campaign that attracts fewer visitors can still account for more completed subscriptions.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'One signup can generate a button click, a success page and a confirmation. Pick one event for reporting.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'plausible': 'Goal reporting',
          'fathomanalytics': 'Custom events',
          'pirsch': 'Segmentation',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'plausible': 'Signup goal',
          'fathomanalytics': 'Paid subscription',
          'pirsch': 'Campaign tag',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'plausible',
      pros: ['Keep a small set of outcomes visible'],
      cons: ['A page goal may count reloads'],
    },
    {
      slug: 'fathomanalytics',
      pros: ['Associate a value with an event'],
      cons: ['Estimated value can diverge from receipts'],
    },
    {
      slug: 'pirsch',
      pros: ['Break down actions by campaign'],
      cons: ['Inconsistent tags split the same source'],
    },
  ],

  textOverall: {
    title: 'Three totals worth keeping',
    paragraphs: [
      'Run a small internal campaign. Include a duplicate submission, an abandoned form and one confirmed subscription. Reconcile results against the mailing platform\'s confirmed list.',
      'Keep the number of visits, submitted forms and confirmed subscribers in separate columns. Explain each gap before changing the campaign. Confirmation on another device can leave the original visit looking unsuccessful even when the mailing list gained a reader.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Pick Plausible for goal reporting, Fathom Analytics for valued events and Pirsch for tagged segments. Use the mailing platform as the final signup count.',
  },
}
