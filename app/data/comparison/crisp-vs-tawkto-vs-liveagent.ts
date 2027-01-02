import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['crisp', 'tawkto', 'liveagent'] as const

export const crispVsTawktoVsLiveagent: ComparisonPageData = {
  slug: 'crisp-vs-tawkto-vs-liveagent',
  title: 'Crisp vs tawk.to vs LiveAgent',
  description: 'Compare Crisp, tawk.to and LiveAgent on the overnight gap between a website chat and a resolved support ticket.',
  category: ['communication'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Crisp', url: 'https://crisp.chat/en/' },
    { label: 'tawk.to', url: 'https://www.tawk.to/' },
    { label: 'LiveAgent', url: 'https://www.liveagent.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Measure the time to a useful answer across shifts as well as the speed of the first reply.',
  },

  textOverview: {
    title: 'Who answers after closing time?',
    paragraphs: [
      'At 11 p.m. a shopper reports a missing parcel, closes the browser and sends an email in the morning. The day shift needs one owner and enough context to avoid starting again.',
      'With tawk.to, begin at the point where a live operator signs off. In Crisp, look for the context a teammate can recover when the same shopper returns by email. In LiveAgent, follow the open case through an internal request to the warehouse. The parcel is still missing after the chat ends.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A late request needs a clear expectation for the customer and an owner on the next shift.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'crisp': 'Support inbox',
          'tawkto': 'Website chat',
          'liveagent': 'Help desk',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'crisp': 'Customer conversation',
          'tawkto': 'Live widget',
          'liveagent': 'Ticket assignment',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'crisp',
      pros: ['Bring support messages into a shared workspace'],
      cons: ['Unmatched visitors can create separate threads'],
    },
    {
      slug: 'tawkto',
      pros: ['Offer help while a visitor is on the site'],
      cons: ['A widget cannot provide overnight staffing'],
    },
    {
      slug: 'liveagent',
      pros: ['Follow an issue beyond the original chat'],
      cons: ['Routine questions can create queue noise'],
    },
  ],

  textOverall: {
    title: 'One customer, two conversations',
    paragraphs: [
      'Use dummy order details, go offline mid-chat and return by email. See whether the agent can connect the reports without asking for sensitive information in a public channel.',
      'Have a second operator pick up the morning email. Check whether they can find the order number and the last promised update without asking the shopper to repeat either. Close the case only after recording what the warehouse reported.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try tawk.to for staffed website chat, Crisp for shared conversations and LiveAgent when a case must remain open across shifts.',
  },
}
