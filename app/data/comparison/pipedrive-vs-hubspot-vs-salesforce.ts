import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['pipedrive', 'hubspot', 'salesforce'] as const

export const pipedriveVsHubspotVsSalesforce: ComparisonPageData = {
  slug: 'pipedrive-vs-hubspot-vs-salesforce',
  title: 'Pipedrive vs HubSpot vs Salesforce',
  description: 'Pipedrive, HubSpot and Salesforce approach the sales pipeline differently. Follow one customer through two simultaneous deals.',
  category: ['crm', 'sales'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Pipedrive', url: 'https://www.pipedrive.com/pl' },
    { label: 'HubSpot', url: 'https://www.hubspot.com/' },
    { label: 'Salesforce', url: 'https://www.salesforce.com/eu/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A salesperson may care most about the next call. A manager may need the history behind a forecast that includes several contracts.',
  },

  textOverview: {
    title: 'How much context does a deal need?',
    paragraphs: [
      'An existing customer asks for an upgrade while negotiating a renewal. A contact list alone cannot tell the account manager which conversation needs attention.',
      'Imagine a 12,000 annual renewal and a proposed upgrade worth 3,000. If the upgrade closes in May while the renewal remains uncertain until August, the manager needs two values, two expected dates and possibly two owners. The customer should still appear as one organization with a coherent conversation history.',
      'Pipedrive gives a rep a straightforward way to work with separate deals and activities. If the next action is always the most important field, that can be enough structure. HubSpot is especially relevant if an upgrade begins with a webinar or a support question. The benefit depends on those interactions reaching the correct contact and company before the salesperson calls.',
      'In Salesforce, the case for investing in a more detailed account model grows when a parent company negotiates terms for several subsidiaries or different territories share credit for a sale. Ask an administrator to demonstrate those relationships in a report. A configuration that only its original developer can explain is expensive to maintain.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'The right amount of structure depends on how many people have to understand a deal after the first call.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'pipedrive': 'Pipeline',
          'hubspot': 'Customer history',
          'salesforce': 'Account model',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'pipedrive': 'Next activity on a deal',
          'hubspot': 'Campaign touchpoint',
          'salesforce': 'Two opportunities under one account',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'pipedrive',
      pros: ['Make overdue follow-ups visible'],
      cons: ['Qualification rules still need an owner'],
    },
    {
      slug: 'hubspot',
      pros: ['Connect marketing activity with sales follow-up'],
      cons: ['Repeated submissions can confuse attribution'],
    },
    {
      slug: 'salesforce',
      pros: ['Represent several sales processes'],
      cons: ['Custom fields and permissions require upkeep'],
    },
  ],

  textOverall: {
    title: 'Where a forecast can go wrong',
    paragraphs: [
      'Close the upgrade and leave the renewal open. Check the forecast, the next reminder and what a new account owner sees.',
      'A renewal valued at 12,000 and an upgrade quote for 15,000 could mean 27,000 in new business or a single replacement contract worth 15,000. Define what the amount field represents before comparing pipeline totals. No CRM can resolve that ambiguity from the figures alone.',
      'Give a new rep the account after one contact has left. They should see which terms were already offered, what the buyer still needs to decide and whom to contact about invoicing. Include the effort required to clean old records when estimating the cost of a move.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Pipedrive fits activity-led selling. Try HubSpot if acquisition history matters and Salesforce if teams need distinct rules for related opportunities.',
  },
}
