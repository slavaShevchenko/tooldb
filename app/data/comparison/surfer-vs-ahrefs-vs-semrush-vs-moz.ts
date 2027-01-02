import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['surfer', 'ahrefs', 'semrush', 'moz'] as const

export const surferVsAhrefsVsSemrushVsMoz: ComparisonPageData = {
  slug: 'surfer-vs-ahrefs-vs-semrush-vs-moz',
  title: 'Surfer vs Ahrefs vs Semrush vs Moz',
  description: 'Compare Surfer, Ahrefs, Semrush and Moz when a previously useful page stops attracting readers.',
  category: ['seo', 'marketing'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Surfer', url: 'https://surfer.ai/' },
    { label: 'Ahrefs', url: 'https://ahrefs.com/' },
    { label: 'Semrush', url: 'https://www.semrush.com/' },
    { label: 'Moz', url: 'https://moz.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Investigate the cause of the decline before making a list of changes to the article.',
  },

  textOverview: {
    title: 'Diagnosing a page that lost traffic',
    paragraphs: [
      'Start with impressions and clicks by query. A lower click rate at the same position calls for a different investigation from losing visibility across an entire topic.',
      'Suppose a guide still attracts impressions for its main query but loses the smaller searches that once brought readers to a troubleshooting section. The first thing to recover is the list of affected queries and the pages that now appear for them. A different page from your own site may be picking up the same demand.',
      'Surfer is useful for developing an editorial hypothesis about topics a reader might be missing. Read the actual search results before adding a section. A term can appear frequently because competing pages sell a related product, while your visitor only needs instructions. Ahrefs gives you a different angle through referring pages and links. Verify a reported loss at the original URL, particularly after a redirect or domain change.',
      'Semrush is a good place to investigate competitors and the mix of terms their pages appear for. Moz is worth comparing when the ongoing work centers on a defined set of queries and their ranking URLs. The four products overlap. Choose the investigation that takes your team the longest and ask each tool to shorten that job.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Start with the evidence you lack. A page edit, a missing link and a change in competing results call for different investigations.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'surfer': 'Page content',
          'ahrefs': 'Link research',
          'semrush': 'Competition',
          'moz': 'Search visibility',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'surfer': 'Editorial brief',
          'ahrefs': 'Referring pages',
          'semrush': 'Keyword overlap',
          'moz': 'Tracked rankings',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'surfer',
      pros: ['Spot questions the article misses'],
      cons: ['A score cannot judge original reporting'],
    },
    {
      slug: 'ahrefs',
      pros: ['Find lost links worth investigating'],
      cons: ['An index can miss recent changes'],
    },
    {
      slug: 'semrush',
      pros: ['Identify other pages gaining ground'],
      cons: ['Estimates differ from first-party traffic'],
    },
    {
      slug: 'moz',
      pros: ['Follow a defined keyword set'],
      cons: ['Untracked topics can go unnoticed'],
    },
  ],

  textOverall: {
    title: 'What would justify rewriting the page?',
    paragraphs: [
      'Choose one declining URL and one steady neighbor. Hold country and device constant. Write down which observation would justify changing the copy before opening an editor.',
      'Take a week with 10,000 impressions and 300 clicks. If impressions remain at 10,000 while clicks fall to 150, the click rate has halved. A change in the results layout, the mix of searches or the snippet could be involved. Now consider 5,000 impressions and 150 clicks. The click rate is unchanged, so start by investigating lost visibility or demand.',
      'Record the change you make and the date. If you also move the URL, change its title and remove half the copy at once, you will have a much harder time interpreting the next movement.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use Surfer for a content hypothesis, Ahrefs for links, Semrush for competitor research and Moz for a recurring rank check.',
  },
}
