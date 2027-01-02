import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['canny', 'featurebase', 'nolt'] as const

export const cannyVsFeaturebaseVsNolt: ComparisonPageData = {
  slug: 'canny-vs-featurebase-vs-nolt',
  title: 'Canny vs Featurebase vs Nolt',
  description: 'Compare Canny, Featurebase and Nolt on keeping a customer request connected to a support thread and a later release.',
  category: ['productivity', 'community'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Canny', url: 'https://canny.io/' },
    { label: 'Featurebase', url: 'https://www.featurebase.app/' },
    { label: 'Nolt', url: 'https://nolt.io' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Look for a direct path from a requester\'s original words to an accurate description of what shipped.',
  },

  textOverview: {
    title: 'Who hears about a shipped feature?',
    paragraphs: [
      '“Please add export” could mean a CSV of one table or a complete account archive. A public board might show a single popular idea even though the release solves just one request.',
      'In Canny, split the two requests and check how that changes priority. In Featurebase, carry the original support conversation into the discussion so engineers can see why a CSV matters. On Nolt, read the title as a visitor deciding whether to vote. The word “export” alone attracts people with very different expectations.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Keep the list of people who asked for a feature connected to the release, even when requests are merged.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'canny': 'Product feedback',
          'featurebase': 'Support and feedback',
          'nolt': 'Idea board',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'canny': 'Feature request',
          'featurebase': 'Customer conversation',
          'nolt': 'Status update',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'canny',
      pros: ['Organize demand around specific ideas'],
      cons: ['A high vote count can hide different needs'],
    },
    {
      slug: 'featurebase',
      pros: ['Keep product context close to the support team'],
      cons: ['Private details need careful handling before publication'],
    },
    {
      slug: 'nolt',
      pros: ['Make progress visible to requesters'],
      cons: ['Broad statuses can conceal a partial release'],
    },
  ],

  textOverall: {
    title: 'What to announce when one part ships',
    paragraphs: [
      'Submit the two requests separately. Publish only table export and inspect who would be notified. Verify that an account archive remains discoverable as unfinished work.',
      'Publish a draft update for the CSV download. Identify who should receive it and which request should remain open. Someone waiting for a complete archive should be able to tell from the title that the work is still pending.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Look at Canny for product prioritization, Featurebase for support context and Nolt for a public request board. Keep the requested output format in every issue title.',
  },
}
