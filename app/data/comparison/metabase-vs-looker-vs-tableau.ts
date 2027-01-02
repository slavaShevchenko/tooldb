import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['metabase', 'looker', 'tableau'] as const

export const metabaseVsLookerVsTableau: ComparisonPageData = {
  slug: 'metabase-vs-looker-vs-tableau',
  title: 'Metabase vs Looker vs Tableau',
  description: 'Compare Metabase, Looker and Tableau on a dashboard where teams disagree about refunds, dates and the meaning of revenue.',
  category: ['analytics', 'productivity'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Metabase', url: 'https://www.metabase.com/' },
    { label: 'Looker', url: 'https://cloud.google.com/looker' },
    { label: 'Tableau', url: 'https://www.tableau.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Agree on one transaction that the report must explain before debating how the dashboard should look.',
  },

  textOverview: {
    title: 'Who owns the definition of revenue?',
    paragraphs: [
      'Sales reports bookings by order date. Finance tracks payments and later refunds. A cleaner chart cannot repair a disagreement over which transactions belong in the metric.',
      'In Metabase, have an analyst show the query behind the total. In Looker, ask where the team would define net revenue so another dashboard could reuse it. In Tableau, explore the distribution by date and region. One large refund can explain a trend that a headline figure obscures.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Agree on how to handle refunds and currency conversion before deciding where to calculate the metric.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'metabase': 'Data questions',
          'looker': 'Semantic modeling',
          'tableau': 'Visual analysis',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'metabase': 'SQL query',
          'looker': 'Shared measure',
          'tableau': 'Interactive dashboard',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'metabase',
      pros: ['Inspect how an analyst calculated a result'],
      cons: ['Independent queries can drift apart'],
    },
    {
      slug: 'looker',
      pros: ['Reuse a governed metric across reports'],
      cons: ['Model changes need review and ownership'],
    },
    {
      slug: 'tableau',
      pros: ['Explore differences by product and region'],
      cons: ['Local calculations can diverge from a central rule'],
    },
  ],

  textOverall: {
    title: 'Reconcile a single order',
    paragraphs: [
      'Create a January sale refunded in February. Ask two analysts to build monthly views independently, then change the policy and count how many reports require edits.',
      'Pick an order placed just before midnight and refunded next month. Follow it through both reports. If each team can explain the different month and sign, the dashboards may both be right. Document the convention beside the chart.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Metabase is a useful starting point for analyst queries, Looker for centralized definitions and Tableau for exploring the shape of the result.',
  },
}
