import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['discourse', 'vanillaforums', 'tribe'] as const

export const discourseVsVanillaForumsVsTribe: ComparisonPageData = {
  slug: 'discourse-vs-vanilla-forums-vs-tribe',
  title: 'Discourse vs Vanilla Forums vs Tribe',
  description: 'Compare Discourse, Higher Logic Vanilla and Tribe, now Bettermode, for support discussions that need to become reusable knowledge.',
  category: ['community'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Discourse', url: 'https://www.discourse.org/' },
    { label: 'Vanilla Forums', url: 'https://vanilla.higherlogic.com/vanilla/platform-overview/' },
    { label: 'Tribe', url: 'https://bettermode.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Look at what happens when the most popular answer in a community goes out of date.',
  },

  textOverview: {
    title: 'Can a community answer outlive the thread?',
    paragraphs: [
      'An accepted workaround becomes wrong after a software update. A search result still points to the original thread. Can a moderator steer readers to the current answer without erasing the discussion?',
      'In Discourse, start with the original thread and see how a maintainer can point readers to the latest answer. In Vanilla, give a support agent the job of finding related cases. For a Tribe community now evaluating Bettermode, look at the discussion from inside the product where people first encountered it.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A good answer is easier to reuse when a new member can find it through search and see whether it is still current.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'discourse': 'Discussion forum',
          'vanillaforums': 'Customer community',
          'tribe': 'Embedded community',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'discourse': 'Moderated topic',
          'vanillaforums': 'Support discussion',
          'tribe': 'In-product discussion',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'discourse',
      pros: ['Keep a public history of replies'],
      cons: ['Old threads need active maintenance'],
    },
    {
      slug: 'vanillaforums',
      pros: ['Gather customer questions in a dedicated space'],
      cons: ['Escalation ownership needs definition'],
    },
    {
      slug: 'tribe',
      pros: ['Bring a community into a product with Bettermode'],
      cons: ['Embedded access depends on integration work'],
    },
  ],

  textOverall: {
    title: 'Keep the useful history',
    paragraphs: [
      'Publish a sample answer, supersede it and search for the old wording while signed out. Check that internal notes remain private and the corrected answer is easy to find.',
      'Someone on an older release may still need the original workaround. Add the affected version beside each answer and follow an old bookmark. The goal is to preserve the explanation while making the current advice obvious to a reader arriving halfway down the page.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Choose Discourse for forum-style discussion. Compare Vanilla for organized customer support and Bettermode for embedded participation. Existing Tribe teams should inventory old links.',
  },
}
