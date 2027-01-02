import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['close', 'folk', 'attio'] as const

export const closeVsFolkVsAttio: ComparisonPageData = {
  slug: 'close-vs-folk-vs-attio',
  title: 'Close vs folk vs Attio',
  description: 'Compare Close, folk and Attio when a contact changes jobs but the old company still has an open deal.',
  category: ['crm', 'sales'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Close', url: 'https://close.com/' },
    { label: 'folk', url: 'https://www.folk.app/' },
    { label: 'Attio', url: 'https://attio.com/pricing/eur' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Preserve the relationship between a person and the company they represented at the time of each deal.',
  },

  textOverview: {
    title: 'One contact, two companies',
    paragraphs: [
      'A buyer leaves a company and becomes a prospect at a second one. Replacing the company field may erase the explanation for last year\'s deal. Duplicating the person can split the conversation.',
      'In Close, find the calls that belong to the first deal. In folk, decide which relationship lists the buyer should still appear in. In Attio, model the person and the two companies separately and examine how to preserve the dates of each relationship. A new job changes future correspondence without rewriting the last contract.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A change of employer should preserve earlier conversations without assigning them to the new account.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'close': 'Sales communication',
          'folk': 'Contact management',
          'attio': 'Data modeling',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'close': 'Call history',
          'folk': 'Relationship list',
          'attio': 'Related records',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'close',
      pros: ['Keep calls and messages close to the deal'],
      cons: ['An activity stream can obscure older affiliations'],
    },
    {
      slug: 'folk',
      pros: ['Organize contacts around a specific initiative'],
      cons: ['Separate lists need consistent updates'],
    },
    {
      slug: 'attio',
      pros: ['Represent a business-specific relationship'],
      cons: ['Extra objects require agreement on naming and ownership'],
    },
  ],

  textOverall: {
    title: 'Look back from the old company',
    paragraphs: [
      'Move a sample buyer to a new employer. Ask a second rep to find the old contract, the new opportunity and the last conversation without opening a spreadsheet.',
      'Ask a colleague to reconstruct last quarter’s sale using the company record alone. Then prepare the next call from the buyer’s new record. Both views should tell a consistent story about which company placed the order.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Look at Close for call-heavy sales, folk for relationship lists and Attio for a more explicit record model. Preserve the former employer wherever past deals depend on it.',
  },
}
