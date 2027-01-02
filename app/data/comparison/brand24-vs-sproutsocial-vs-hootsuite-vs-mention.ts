import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['brand24', 'sproutsocial', 'hootsuite', 'mention'] as const

export const brand24VsSproutsocialVsHootsuiteVsMention: ComparisonPageData = {
  slug: 'brand24-vs-sproutsocial-vs-hootsuite-vs-mention',
  title: 'Brand24 vs Sprout Social vs Hootsuite vs Mention',
  description: 'Compare Brand24, Sprout Social, Hootsuite and Mention when a complaint starts outside your own social accounts.',
  category: ['marketing'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Brand24', url: 'https://brand24.com/' },
    { label: 'Sprout Social', url: 'https://sproutsocial.com/' },
    { label: 'Hootsuite', url: 'https://www.hootsuite.com/' },
    { label: 'Mention', url: 'https://mention.com/en/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Separate the work of finding a conversation from the work of coordinating a response.',
  },

  textOverview: {
    title: 'A mention is only the beginning',
    paragraphs: [
      'A screenshot of a customer complaint circulates over a weekend. Communications needs to understand its spread while support needs to avoid replying twice.',
      'Monitoring and response have different clocks. The analyst wants to know whether a discussion is spreading to new audiences. The person covering the inbox needs to see whether a colleague already promised a refund. A chart of volume helps with the first question and may say very little about the second.',
      'Brand24 and Mention are useful starting points for tracking public references to a term across sources. How well they work depends on the language, spelling and sources you actually need. Include the founder’s name, a product nickname and an unrelated organization with a similar name in the first search. Read the underlying posts before treating sentiment labels as a count of complaints.',
      'Sprout Social and Hootsuite are worth comparing when the people investigating an issue also manage the accounts that publish and reply. Look at the inbox and approval permissions available under the proposed plan. A person who can see a mention may still need a separate permission to respond on behalf of the brand.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Separate detecting a public comment from assigning a reply and recording the outcome.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'brand24': 'Listening',
          'sproutsocial': 'Customer response',
          'hootsuite': 'Publishing',
          'mention': 'Media monitoring',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'brand24': 'Sentiment change',
          'sproutsocial': 'Team inbox',
          'hootsuite': 'Scheduled posts',
          'mention': 'Brand alert',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'brand24',
      pros: ['Surface unusual reactions'],
      cons: ['Sarcasm needs human review'],
    },
    {
      slug: 'sproutsocial',
      pros: ['Coordinate replies across a team'],
      cons: ['Clear assignment rules are essential'],
    },
    {
      slug: 'hootsuite',
      pros: ['Review upcoming messages during an incident'],
      cons: ['A publishing calendar misses outside discussion'],
    },
    {
      slug: 'mention',
      pros: ['Follow references beyond direct messages'],
      cons: ['Common names produce false positives'],
    },
  ],

  textOverall: {
    title: 'One complaint, several audiences',
    paragraphs: [
      'Build a sample of public mentions with known outcomes. Include an unrelated namesake and a repost. Compare misses, false alarms and time to reach the duty manager.',
      'Imagine 40 captured posts. Thirty are shares of the original screenshot, five are unrelated and five describe separate experiences. A crisis team needs to know that the original reached many people. Support needs to investigate the independent cases. Deduplicating everything into one number would lose one of those stories.',
      'Draw the evening escalation route before buying more alerts. Decide who acknowledges a case, who can pause scheduled posts and where to leave an internal note that the next shift will actually see.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'For monitoring, compare Brand24 and Mention on recall. For a response team, weigh Sprout Social against Hootsuite by who owns replies and scheduled posts.',
  },
}
