import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['zendesk', 'freshdesk', 'intercom', 'salesforceservicecloud'] as const

export const zendeskVsFreshdeskVsIntercomVsSalesforceservicecloud: ComparisonPageData = {
  slug: 'zendesk-vs-freshdesk-vs-intercom-vs-salesforceservicecloud',
  title: 'Zendesk vs Freshdesk vs Intercom vs Salesforce Service Cloud',
  description: 'Compare Zendesk, Freshdesk, Intercom and Salesforce Service Cloud on the handoff from a customer conversation to an owned case.',
  category: ['communication', 'crm'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Zendesk', url: 'https://www.zendesk.com' },
    { label: 'Freshdesk', url: 'https://www.freshworks.com/freshdesk/' },
    { label: 'Intercom', url: 'https://www.intercom.com/' },
    { label: 'Salesforce Service Cloud', url: 'https://www.salesforce.com/service/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Count how many times a customer has to explain the issue as it moves between agents.',
  },

  textOverview: {
    title: 'A complaint that crosses channels',
    paragraphs: [
      'A customer starts in chat and emails a photo later. A fast first response means little if the second agent asks for the order number again.',
      'The first message says an order arrived damaged. The customer then sends a photograph from a work address and calls from a number on a family account. An agent needs enough information to connect the conversation safely and a way to ask for missing details without making the customer repeat the entire story.',
      'Zendesk and Freshdesk are useful starting points for teams that organize work around queues, priorities and promised response times. Compare what happens to a ticket when a specialist takes it over and a supervisor still needs to track the original deadline. A small distinction between an internal note and a public reply can matter more than an extra reporting dashboard.',
      'Intercom makes a stronger case when the conversation begins inside an application where a customer already has an account. Salesforce Service Cloud is worth evaluating if support decisions depend on a contract, product entitlement or renewal history already maintained in Salesforce. In either situation, examine which fields an agent can actually see under normal permissions.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'The useful unit of work is the customer’s unresolved problem, even if it generated three separate messages.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'zendesk': 'Service operations',
          'freshdesk': 'Help desk',
          'intercom': 'Messaging',
          'salesforceservicecloud': 'CRM service',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'zendesk': 'Ticket queue',
          'freshdesk': 'Assigned ticket',
          'intercom': 'Conversation handoff',
          'salesforceservicecloud': 'Account case',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'zendesk',
      pros: ['Organize work across support groups'],
      cons: ['Routing rules can conflict'],
    },
    {
      slug: 'freshdesk',
      pros: ['Track an issue to closure'],
      cons: ['Duplicates split the history'],
    },
    {
      slug: 'intercom',
      pros: ['Move from automated replies to a person'],
      cons: ['A poor handoff repeats questions'],
    },
    {
      slug: 'salesforceservicecloud',
      pros: ['Show support work alongside customer records'],
      cons: ['Matching contacts requires clean CRM data'],
    },
  ],

  textOverall: {
    title: 'A more revealing service metric',
    paragraphs: [
      'Use a different email alias for the follow-up. Check how the agent confirms identity before combining records and which timer survives a merge.',
      'A bot can acknowledge a complaint immediately while the customer waits two days for a replacement. Keep separate figures for the first reply, the first useful action and the time until the customer receives an answer. Include cases that reopen. A queue can look efficient if a fresh ticket starts every time the same problem returns.',
      'Ask an agent to prepare the handoff to the warehouse. They should be able to include the picture and order reference without forwarding unrelated account information. Record how many other systems the agent had to open to finish that step.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Intercom for chat-led service and Salesforce for account context. Compare Zendesk and Freshdesk with your actual queue and escalation rules.',
  },
}
