import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['helpscout', 'livechat', 'drift', 'tidio'] as const

export const helpscoutVsLivechatVsDriftVsTidio: ComparisonPageData = {
  slug: 'helpscout-vs-livechat-vs-drift-vs-tidio',
  title: 'Help Scout vs LiveChat vs Drift vs Tidio',
  description: 'Moving off Drift? Compare Help Scout, LiveChat and Tidio for sales handoffs, staffed chat and follow-up by email.',
  category: ['communication'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Help Scout', url: 'https://www.helpscout.com/' },
    { label: 'LiveChat', url: 'https://www.livechat.com/' },
    { label: 'Drift', url: 'https://help.salesloft.com/s/article/Drift-Sunset-FAQ' },
    { label: 'Tidio', url: 'https://www.tidio.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Define a successful conversation for each visitor. A qualified lead and a resolved support issue belong in different queues.',
  },

  textOverview: {
    title: 'Sales lead or support request?',
    paragraphs: [
      '“Can I add ten seats?” might come from a prospect or a paying customer. Sending both to a demo calendar creates work for support.',
      'An anonymous visitor on the pricing page probably needs to understand plans and get a quote. A signed-in administrator may already have the right plan and need a change before a new team starts on Monday. The first person belongs with sales. The second may need a billing specialist who can inspect the account.',
      'LiveChat is a straightforward comparison for a business with staff covering the website while it is open. Help Scout deserves a look if the work often continues in email after the visitor leaves. Tidio is particularly relevant to a store trying to handle recurring questions about availability or delivery without sending every visitor to a live agent.',
      'Salesloft has announced the sunset of Drift. Teams with existing playbooks should use those rules as a description of the current sales process. Record which pages trigger a conversation, which questions qualify a lead and where meeting requests land. Some of those jobs may be better handled by an ordinary form and calendar link after the move.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Choose the destination of the handoff first. An existing customer may need a ticket while a prospect needs a meeting.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'helpscout': 'Shared inbox',
          'livechat': 'Live assistance',
          'drift': 'Sales qualification',
          'tidio': 'Automated support',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'helpscout': 'Customer thread',
          'livechat': 'Visitor chat',
          'drift': 'Demo request',
          'tidio': 'Store FAQ',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'helpscout',
      pros: ['Keep replies together across shifts'],
      cons: ['Urgent chats need separate staffing expectations'],
    },
    {
      slug: 'livechat',
      pros: ['Answer during a browsing session'],
      cons: ['Response time depends on coverage'],
    },
    {
      slug: 'drift',
      pros: ['Existing playbooks document which visitors should reach sales'],
      cons: ['Salesloft has announced the Drift sunset. Preserve routing rules before moving.'],
    },
    {
      slug: 'tidio',
      pros: ['Handle repeat questions before escalation'],
      cons: ['Order exceptions need a human fallback'],
    },
  ],

  textOverall: {
    title: 'When a handoff needs to survive overnight',
    paragraphs: [
      'Ask the same question signed out, signed in and outside business hours. Inspect the destination and what the next person knows.',
      'Try a visitor who supplies an email address but leaves before an answer arrives. Have the next shift pick up the question and respond. The conversation needs a clear owner, and the visitor needs a way to recognize the reply. A perfectly routed chat is of little use if nobody follows up after the browser closes.',
      'For a small team, compare the cost of two hours of staffed chat with the value of the issues resolved in that time. A dependable next-day response can be a better promise than a live badge nobody consistently watches.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Document your Drift sales handoffs before migration. Try Help Scout for ongoing correspondence, LiveChat for staffed sessions and Tidio for routine store questions.',
  },
}
