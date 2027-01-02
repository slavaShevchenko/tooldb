import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['similarweb', 'spyfu', 'seranking', 'ahrefs'] as const

export const similarwebVsSpyfuVsSerankingVsAhrefs: ComparisonPageData = {
  slug: 'similarweb-vs-spyfu-vs-seranking-vs-ahrefs',
  title: 'Similarweb vs SpyFu vs SE Ranking vs Ahrefs',
  description: 'Similarweb, SpyFu, SE Ranking and Ahrefs answer different questions about the same competitor. Choose a signal you can cross-check.',
  category: ['seo', 'analytics'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Similarweb', url: 'https://www.similarweb.com/' },
    { label: 'SpyFu', url: 'https://www.spyfu.com/' },
    { label: 'SE Ranking', url: 'https://seranking.com/' },
    { label: 'Ahrefs', url: 'https://ahrefs.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Write down the decision you would change if a competitor estimate turned out to be wrong by half.',
  },

  textOverview: {
    title: 'How much can a competitor estimate tell you?',
    paragraphs: [
      'A rival appears to double its visits. Before copying its strategy, ask whether the estimate includes paid campaigns, referrals and visits to unrelated subdomains.',
      'A new distribution partner may send thousands of referrals without changing a single search ranking. A paid campaign can create a temporary burst of brand searches. Those are different explanations for the same headline and suggest very different responses from a competitor.',
      'Use Similarweb to investigate the broad shape of a domain’s acquisition mix. SpyFu is worth opening when the interesting question is which search ads or paid terms have appeared repeatedly. A visible ad does not tell you what the advertiser ultimately paid or earned. Look at the landing page and the offer before drawing conclusions about its audience.',
      'SE Ranking is useful for following a chosen set of search terms in the markets where you compete. Ahrefs can help connect a growing page with new referring sites and search visibility. Neither a list of new links nor a local ranking report is a full account of the domain’s traffic. Decide whether you need a market estimate or evidence about individual pages.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Use competitor data to form a question you can check against your own search and sales records.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'similarweb': 'Traffic mix',
          'spyfu': 'Paid search',
          'seranking': 'Rank monitoring',
          'ahrefs': 'Organic research',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'similarweb': 'Channel share',
          'spyfu': 'Competitor ad terms',
          'seranking': 'Local keyword set',
          'ahrefs': 'Competing URLs',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'similarweb',
      pros: ['Explore sources beyond search'],
      cons: ['Small sites can have sparse coverage'],
    },
    {
      slug: 'spyfu',
      pros: ['Discover possible bidding themes'],
      cons: ['A visible ad reveals little about profit'],
    },
    {
      slug: 'seranking',
      pros: ['Repeat a comparison in one market'],
      cons: ['An initial list can bias the trend'],
    },
    {
      slug: 'ahrefs',
      pros: ['Trace query overlap to specific pages'],
      cons: ['Traffic estimates rely on assumptions'],
    },
  ],

  textOverall: {
    title: 'What if the estimate is off by half?',
    paragraphs: [
      'Look up your own site first. Compare direction, scale and channel definitions with your analytics for the same month. Record any mismatch before reporting a competitor number.',
      'Suppose a research tool estimates that a rival gets 40,000 visits a month. Repeat your planning calculation at 20,000 and 60,000. If the same category still deserves a small experiment, the exact number may matter little. If a modest revision changes the investment decision, seek stronger evidence before spending money.',
      'For a client report, keep the platform, date range, market and device filter alongside each estimate. A change from global traffic to one country can produce a convincing chart of a decline that never happened.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Reach for Similarweb for channels, SpyFu for ads, SE Ranking for a fixed watchlist and Ahrefs for organic pages. Treat estimates as leads for research.',
  },
}
