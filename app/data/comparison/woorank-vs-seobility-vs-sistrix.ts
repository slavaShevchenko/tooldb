import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['woorank', 'seobility', 'sistrix'] as const

export const woorankVsSeobilityVsSistrix: ComparisonPageData = {
  slug: 'woorank-vs-seobility-vs-sistrix',
  title: 'WooRank vs Seobility vs Sistrix',
  description: 'Compare WooRank, Seobility and SISTRIX for the first month of a client SEO engagement.',
  category: ['seo', 'marketing'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'WooRank', url: 'https://www.woorank.com/' },
    { label: 'Seobility', url: 'https://www.seobility.net/en/' },
    { label: 'Sistrix', url: 'https://www.sistrix.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A sales meeting needs an example a prospect recognizes. A monthly review needs a measurement you can repeat.',
  },

  textOverview: {
    title: 'A quick audit or a recurring search report?',
    paragraphs: [
      'A new client wants a proposal by Friday and evidence of progress next month. A one-page review may win the meeting but cannot establish a trend by itself.',
      'A prospective client with several hundred pages may want to see one concrete reason to hire you. A retainer client may want to know whether changes to category pages improved visibility relative to competitors. The first conversation benefits from a page somebody can open and fix. The second depends on a consistent series of measurements.',
      'WooRank is worth exploring for a review that an account manager can discuss with a prospect. Seobility is a useful comparison when a technical team wants to revisit site issues after changes and monitor selected keywords. Ask both to separate a repeated template warning from issues that require editing individual articles. A long report is easy to produce and expensive to interpret.',
      'SISTRIX becomes especially relevant when you need historical visibility for a domain and its neighbors. An index based on a provider’s keyword set and your own list of commercially important queries can move in opposite directions. A national brand ranking for a popular general topic may change the first measure without improving a single local enquiry.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A short list of fixes for one site is a different deliverable from a monthly comparison across domains.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'woorank': 'Sales review',
          'seobility': 'Site audit',
          'sistrix': 'Search visibility',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'woorank': 'Prospect website',
          'seobility': 'Crawled pages',
          'sistrix': 'Domain trend',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'woorank',
      pros: ['Open a conversation with a concise assessment'],
      cons: ['A summary needs supporting examples'],
    },
    {
      slug: 'seobility',
      pros: ['Group recurring technical problems'],
      cons: ['Crawl settings change the issue count'],
    },
    {
      slug: 'sistrix',
      pros: ['Compare movement across competing sites'],
      cons: ['A visibility index differs from visits'],
    },
  ],

  textOverall: {
    title: 'Which evidence belongs in a proposal?',
    paragraphs: [
      'Choose a client with two regional sites. Check whether each report distinguishes the domains and whether someone can trace a warning to a URL.',
      'Choose one issue that can be shown at a URL and describe what a customer encounters. A broken navigation link that keeps visitors from a branch page gives a client a clearer reason to act than a change in a composite grade. Estimate whether it needs one template edit or a content review.',
      'For ongoing work, save the baseline export before the first change. Use the same country, keyword definitions and crawl scope next month. If the client launches a second domain, report that change separately rather than folding it into the original trend.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use WooRank to scope a pitch, Seobility to build a repair queue and SISTRIX to follow a competitive trend.',
  },
}
