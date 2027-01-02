import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['landbot', 'intercom', 'manychat', 'chatfuel'] as const

export const landbotVsIntercomVsManychatVsChatfuel: ComparisonPageData = {
  slug: 'landbot-vs-intercom-vs-manychat-vs-chatfuel',
  title: 'Landbot vs Intercom vs ManyChat vs Chatfuel',
  description: 'Compare Landbot, Intercom, Manychat and Chatfuel using a booking request that turns into a change of plans.',
  category: ['ai', 'marketing'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Landbot', url: 'https://landbot.io/' },
    { label: 'Intercom', url: 'https://www.intercom.com/' },
    { label: 'ManyChat', url: 'https://manychat.com' },
    { label: 'Chatfuel', url: 'https://chatfuel.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Start with the first place customers contact you and the point where a member of staff must take over.',
  },

  textOverview: {
    title: 'Where does a bot hand over?',
    paragraphs: [
      'A visitor selects a date, then types “actually, make that next Tuesday.” That correction reveals more than a successful trip through a menu.',
      'A menu keeps the first half of a booking predictable. A customer’s correction tests the second half. If the system still holds the original date, a polite message acknowledging the new one can hide a wrong reservation. Find the point where a tentative choice becomes a confirmed entry in the business calendar.',
      'Landbot is worth exploring for a designer who wants to sketch a sequence of questions and see the branches together. Manychat is particularly relevant when the conversation begins on a social post or in direct messages. Ask which interactions are available on the specific account and channel you use. A flow that works on a website may have different delivery rules inside a messaging app.',
      'Chatfuel is another option for a business handling routine inquiries and bookings through messages. Intercom becomes more attractive when a conversation needs to turn into a support case for a known customer. Show the person taking over the exact details already collected. Copying an entire transcript into a ticket can bury the one field that needs correcting.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Map the last automated step and the first action a person must take in each channel.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'landbot': 'Guided intake',
          'intercom': 'Customer service',
          'manychat': 'Social messaging',
          'chatfuel': 'Sales chat',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'landbot': 'Website flow',
          'intercom': 'Agent escalation',
          'manychat': 'Instagram response',
          'chatfuel': 'Booking inquiry',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'landbot',
      pros: ['Collect a predictable set of answers'],
      cons: ['Free text creates branches to maintain'],
    },
    {
      slug: 'intercom',
      pros: ['Pass unresolved questions to support'],
      cons: ['Agents need enough context to resume'],
    },
    {
      slug: 'manychat',
      pros: ['Start a conversation from social activity'],
      cons: ['Channel rules restrict follow-up'],
    },
    {
      slug: 'chatfuel',
      pros: ['Handle questions during qualification'],
      cons: ['Availability needs a dependable source'],
    },
  ],

  textOverall: {
    title: 'A booking is a change to a real system',
    paragraphs: [
      'Interrupt the flow twice. Ask a person to finish the booking and confirm that only the corrected date appears in the calendar.',
      'Use a demonstration calendar with two available times. Ask two people to choose the same slot and then abandon one conversation before confirmation. See when the slot becomes available again. That behavior depends on the scheduling integration as well as the conversation builder.',
      'Write the fallback message first. It should tell a visitor whether anything has been booked, what to do next and when somebody can help. A clear answer at that moment is often worth more than adding another automated response.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Landbot suits structured intake, Intercom suits service escalation, Manychat suits social entry points and Chatfuel merits a trial for conversational sales.',
  },
}
