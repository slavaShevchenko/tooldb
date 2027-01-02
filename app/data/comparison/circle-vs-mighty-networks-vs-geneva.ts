import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['circle', 'mightynetworks', 'geneva'] as const

export const circleVsMightyNetworksVsGeneva: ComparisonPageData = {
  slug: 'circle-vs-mighty-networks-vs-geneva',
  title: 'Circle vs Mighty Networks vs Geneva',
  description: 'Compare Circle, Mighty Networks and Geneva when members join for a recurring class, a paid network or events nearby.',
  category: ['community', 'communication'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Circle', url: 'https://circle.so/' },
    { label: 'Mighty Networks', url: 'https://www.onmighty.com/' },
    { label: 'Geneva', url: 'https://bumble.com/newsroom/en_US/bumble-launches-new-bff-app-as-people-enter-the-great-frienaissance' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Trace the journey from joining a group to taking part in a conversation, a class or a local event.',
  },

  textOverview: {
    title: 'A course community or a local group?',
    paragraphs: [
      'A new member signs up two weeks late. A course participant needs the missed material. A local runner needs to know where the group meets next Saturday.',
      'In Circle, follow the invitation to the space where a newcomer should begin. In Mighty Networks, walk through the same journey on a phone between meetings. For a group that met on Geneva, first locate its active members and organizers. Moving a list of names is little help if the people who ran events have moved elsewhere.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A course cohort needs access to specific lessons. A local group needs a way for neighbors to find each other again.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'circle': 'Community learning',
          'mightynetworks': 'Paid network',
          'geneva': 'Local groups',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'circle': 'Lesson discussion',
          'mightynetworks': 'Member group',
          'geneva': 'Meetup discovery',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'circle',
      pros: ['Bring course material and conversation together'],
      cons: ['Discussion can bury a required lesson'],
    },
    {
      slug: 'mightynetworks',
      pros: ['Organize recurring participation around membership'],
      cons: ['Different access levels require maintenance'],
    },
    {
      slug: 'geneva',
      pros: ['Focus on finding nearby people'],
      cons: ['Confirm regional availability and the current app before inviting anyone'],
    },
  ],

  textOverall: {
    title: 'The first evening without a moderator',
    paragraphs: [
      'Create a late-joiner account and look for the next event, the previous recording and a way to ask a private question. Check what remains visible after leaving.',
      'Give a newcomer ten minutes to find the next live session, the last recording and a place to ask for help. Record where they hesitate. A welcome post with three maintained links can do more for attendance than another channel.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Circle and Mighty Networks on access after enrollment. Bumble used Geneva’s technology for the US BFF relaunch. Check where your existing group meets before asking members to create new accounts.',
  },
}
