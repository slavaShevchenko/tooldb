import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['front', 'missive', 'hiver'] as const

export const frontVsMissiveVsHiver: ComparisonPageData = {
  slug: 'front-vs-missive-vs-hiver',
  title: 'Front vs Missive vs Hiver',
  description: 'Compare Front, Missive and Hiver when several people share a customer inbox and a reply needs approval.',
  category: ['communication', 'productivity'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Front', url: 'https://front.com/' },
    { label: 'Missive', url: 'https://missiveapp.com/' },
    { label: 'Hiver', url: 'https://hiverhq.com' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Read status, ownership and permission to send are three separate decisions in a shared mailbox.',
  },

  textOverview: {
    title: 'Who owns the next reply?',
    paragraphs: [
      'A support agent starts writing while a finance colleague investigates a disputed invoice. A second agent opens the same email. A read indicator gives little guidance about who should send the reply.',
      'In Missive, invite a colleague to improve the draft before sending it. In Front, follow the owner and deadline as the case changes queues. In Hiver, ask a Gmail user to find the last internal decision from their usual inbox. The customer needs one answer even if several people helped write it.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A shared inbox works best when the team can distinguish an internal discussion from a reply the customer has received.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'front': 'Service operations',
          'missive': 'Collaborative email',
          'hiver': 'Help desk',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'front': 'Shared queue',
          'missive': 'Private discussion and draft',
          'hiver': 'Gmail or Hiver Omni',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'front',
      pros: ['Coordinate customer messages across a team'],
      cons: ['Routing decisions need ongoing review'],
    },
    {
      slug: 'missive',
      pros: ['Work on the wording inside the conversation'],
      cons: ['Internal discussion needs a clear final sender'],
    },
    {
      slug: 'hiver',
      pros: ['Choose between a Gmail workflow and a dedicated workspace'],
      cons: ['The two interfaces need separate evaluation'],
    },
  ],

  textOverall: {
    title: 'The person with the draft goes home',
    paragraphs: [
      'Open the message on two accounts, draft a response together and reassign it before sending. Inspect the sent copy for internal notes and verify who owns the next inbound message.',
      'Leave the message unsent and hand the case to the next shift. Can the new owner see which amount finance approved and whether the customer has already received a reply? Compare the number of private messages needed to finish the handoff.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Missive for joint drafting, Front for managed queues and Hiver if staying in Gmail matters. Compare the handoff with an absent teammate as well as a staffed inbox.',
  },
}
