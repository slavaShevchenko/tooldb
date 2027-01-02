import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['posthog', 'logrocket', 'fullstory'] as const

export const posthogVsLogrocketVsFullstory: ComparisonPageData = {
  slug: 'posthog-vs-logrocket-vs-fullstory',
  title: 'PostHog vs LogRocket vs FullStory',
  description: 'Compare PostHog, LogRocket and Fullstory by investigating a checkout error that only affects a subset of customers.',
  category: ['analytics', 'web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'PostHog', url: 'https://posthog.com/' },
    { label: 'LogRocket', url: 'https://logrocket.com/' },
    { label: 'FullStory', url: 'https://www.fullstory.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Start with a single affected session, then find out whether the same behavior appears across a whole release.',
  },

  textOverview: {
    title: 'Why did checkout fail?',
    paragraphs: [
      'The support team has one report of a blank screen. Engineering needs a reproducible error, while product needs to know how many people encountered it after a release.',
      'LogRocket gives an engineer a reason to start from a specific failure and trace the surrounding actions. In Fullstory, look for more people who got stuck in the same place. In PostHog, compare the affected path across release groups. The three investigations answer different questions about the same incident.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Identify whether you need a session replay, an exception trace or an overview of where visitors leave the funnel.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'posthog': 'Release analysis',
          'logrocket': 'Debugging',
          'fullstory': 'Behavior analysis',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'posthog': 'Flag exposure',
          'logrocket': 'Error and replay',
          'fullstory': 'Repeated clicks',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'posthog',
      pros: ['Compare outcomes around a feature rollout'],
      cons: ['Incorrect exposure events distort the comparison'],
    },
    {
      slug: 'logrocket',
      pros: ['Review the steps around an exception'],
      cons: ['A valid but confusing response may throw no error'],
    },
    {
      slug: 'fullstory',
      pros: ['Find visible signs of frustration'],
      cons: ['Repeated clicks alone cannot explain intent'],
    },
  ],

  textOverall: {
    title: 'From a replay to a decision',
    paragraphs: [
      'In staging, introduce a harmless delay and a separate failed response. Use dummy data. Ask a developer to distinguish the two and confirm that sensitive fields stay out of recordings.',
      'Write a short incident note covering the action, the observed error and the number of affected sessions. Keep private form values out of the reproduction. A single vivid recording can explain the failure while telling you very little about its frequency.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with LogRocket for exceptions, Fullstory for friction patterns or PostHog for a release comparison tied to feature flags.',
  },
}
