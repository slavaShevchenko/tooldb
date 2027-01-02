import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['replyio', 'outreach', 'salesloft'] as const

export const replyioVsOutreachVsSalesloft: ComparisonPageData = {
  slug: 'replyio-vs-outreach-vs-salesloft',
  title: 'Reply.io vs Outreach vs Salesloft',
  description: 'Compare Reply.io, Outreach and Salesloft on follow-up, forecasting and the actions a sales team takes after a buyer asks to wait.',
  category: ['sales', 'crm'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Reply.io', url: 'https://reply.io/' },
    { label: 'Outreach', url: 'https://www.outreach.ai/' },
    { label: 'Salesloft', url: 'https://www.salesloft.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Decide which system records the buyer\'s request and which systems have to act on it.',
  },

  textOverview: {
    title: 'What changes after a sales call?',
    paragraphs: [
      'A customer postpones a purchase until next quarter. The next email should pause, the forecast should change and the account owner needs a reminder at the right time.',
      'In Reply.io, inspect the next scheduled contact. In Outreach, follow the change into the opportunity review. In Salesloft, start with the list of calls a rep expects to make tomorrow. A pause can look correct in the campaign while the old task remains on somebody’s calendar.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A call can produce a follow-up task, a coaching opportunity and a change to the forecast. Pick the most important output.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'replyio': 'Outreach sequences',
          'outreach': 'Pipeline management',
          'salesloft': 'Sales execution',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'replyio': 'Scheduled touchpoint',
          'outreach': 'Forecast change',
          'salesloft': 'Prioritized task',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'replyio',
      pros: ['Plan a series of contacts'],
      cons: ['A sequence can become stale after a call'],
    },
    {
      slug: 'outreach',
      pros: ['Review deal progress alongside planned activity'],
      cons: ['Forecasts depend on current opportunity data'],
    },
    {
      slug: 'salesloft',
      pros: ['Organize the next action for a rep'],
      cons: ['Task priority can conflict with a customer\'s requested date'],
    },
  ],

  textOverall: {
    title: 'The account changes hands',
    paragraphs: [
      'Record the postponement in the CRM and look at the next day\'s tasks. Verify that nobody else can accidentally restart the conversation from an old queue.',
      'Give another rep the account during the quiet period. Ask them to find the reason for the delay and the date the buyer agreed to speak again. A clear note and one dependable reminder beat three alerts with different dates.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Reply.io for sequence control, Outreach for forecast coordination or Salesloft for daily rep activity. Compare the number of manual updates a postponement requires.',
  },
}
