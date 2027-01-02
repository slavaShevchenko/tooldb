import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['v0', 'boltnew', 'lovable'] as const

export const v0VsBoltnewVsLovable: ComparisonPageData = {
  slug: 'v0-vs-boltnew-vs-lovable',
  title: 'v0 vs Bolt.new vs Lovable',
  description: 'Compare v0, Bolt and Lovable by changing a generated app after the first demo. The difficult part is preserving data and behavior.',
  category: ['ai', 'web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'v0', url: 'https://v0.app/' },
    { label: 'Bolt.new', url: 'https://bolt.new/' },
    { label: 'Lovable', url: 'https://lovable.dev' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Judge the result on a follow-up request after records and links already exist.',
  },

  textOverview: {
    title: 'What survives the prototype?',
    paragraphs: [
      'Build a directory with a search field and a detail page. Then change the URL convention. A prototype can look complete while every saved link points to a missing page.',
      'A designer might spend the afternoon in v0 refining a single result card. A founder working in Bolt or Lovable may already have records behind it. The two prototypes look equally complete in a screenshot. Sorting by a new field quickly exposes the difference between a working query and an attractive sample list.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A generated interface may be a temporary sketch or the first version of a repository someone has to maintain.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'v0': 'Visual editing',
          'boltnew': 'Web prototype',
          'lovable': 'Application builder',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'v0': 'Results layout',
          'boltnew': 'Interactive directory',
          'lovable': 'User-facing app',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'v0',
      pros: ['Refine a screen directly with design controls'],
      cons: ['Appearance alone misses route handling'],
    },
    {
      slug: 'boltnew',
      pros: ['Try a working flow from a prompt'],
      cons: ['Regenerated logic needs regression checks'],
    },
    {
      slug: 'lovable',
      pros: ['Iterate on a complete user journey'],
      cons: ['Ownership of data and accounts needs planning'],
    },
  ],

  textOverall: {
    title: 'When the prototype has customers',
    paragraphs: [
      'Create three records, bookmark one and redeploy after the URL change. Open the bookmark in a private window, then inspect the source and verify how to restore the previous version.',
      'Keep a record with an empty value and bookmark its detail page. After the change, open that URL in a fresh session. Losing a saved link or a customer record is a much bigger repair than adjusting the spacing again.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try v0 for precise interface work. Compare Bolt and Lovable on the effort required to make the second change, recover data and hand the project to a developer.',
  },
}
