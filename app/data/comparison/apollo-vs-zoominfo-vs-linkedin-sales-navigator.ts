import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['apollo', 'zoominfo', 'linkedinsalesnavigator'] as const

export const apolloVsZoominfoVsLinkedinSalesNavigator: ComparisonPageData = {
  slug: 'apollo-vs-zoominfo-vs-linkedin-sales-navigator',
  title: 'Apollo.io vs ZoomInfo vs LinkedIn Sales Navigator',
  description: 'Compare Apollo, ZoomInfo and LinkedIn Sales Navigator on contact research, company context and job changes.',
  category: ['sales', 'crm'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Apollo.io', url: 'https://www.apollo.io/' },
    { label: 'ZoomInfo', url: 'https://www.zoominfo.com/' },
    { label: 'LinkedIn Sales Navigator', url: 'https://business.linkedin.com/sales-solutions/sales-navigator' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Start with a known company and a role. Finding a name, validating an employer and reaching that person are separate jobs.',
  },

  textOverview: {
    title: 'Finding the right person at an account',
    paragraphs: [
      'A lead can have a working email address and still be the wrong buyer. Separate employment checks from contact coverage when sizing up a prospecting database.',
      'A regional procurement lead at a subsidiary and the group purchasing director at headquarters can share a company logo and have completely different responsibilities. A database may return both. The useful question is which source helps a rep understand who controls this purchase, who will use the product and who already knows the account.',
      'LinkedIn Sales Navigator is a useful starting point for examining public job changes and professional relationships. A member can update a profile late, so treat a title as a clue. Apollo brings contact research closer to outreach. That reduces re-entry when a record is right and can spread a bad match quickly if lists are passed straight into a sequence.',
      'ZoomInfo is worth exploring when several teams need account intelligence, enrichment and a shared view of a market. The purchasing decision often comes down to coverage in a particular territory. A large overall database says little about a niche with small, privately held companies and job titles in several languages.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Separate finding a name from finding a current role, a reliable contact method and a warm introduction.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'apollo': 'Prospecting',
          'zoominfo': 'Company intelligence',
          'linkedinsalesnavigator': 'Professional network',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'apollo': 'Contact list and sequence',
          'zoominfo': 'Account profile',
          'linkedinsalesnavigator': 'Saved lead',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'apollo',
      pros: ['Move from research into follow-up'],
      cons: ['An address is weak evidence of responsibility'],
    },
    {
      slug: 'zoominfo',
      pros: ['Research the business before choosing contacts'],
      cons: ['Signals can describe a whole company rather than a buyer'],
    },
    {
      slug: 'linkedinsalesnavigator',
      pros: ['Inspect a person\'s current role'],
      cons: ['Profiles depend on member updates'],
    },
  ],

  textOverall: {
    title: 'How to calculate cost per useful record',
    paragraphs: [
      'Use ten accounts you know well, including two recent job changes. Count correct roles separately from available contact details. Leave outreach switched off.',
      'If 100 lookups return 85 addresses, 60 current job matches and 40 people in the right buying group, divide the cost of the exercise by 40. Keep the rejected records and label the reason for rejection. Missing telephone numbers may matter to one team, while a wrong subsidiary makes a record unusable for nearly everyone.',
      'Ask how a correction travels back into the CRM and how a person who has asked not to be contacted is excluded from a later import. Keep research access separate from permission to send a message.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Sales Navigator for role research, ZoomInfo for account context or Apollo when the same person builds and works the list.',
  },
}
