import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['ghost', 'substack', 'beehiiv'] as const

export const ghostVsSubstackVsBeehiiv: ComparisonPageData = {
  slug: 'ghost-vs-substack-vs-beehiiv',
  title: 'Ghost vs Substack vs Beehiiv',
  description: 'Ghost, Substack and beehiiv each connect publishing with email. Compare the website, reader network and newsletter operation behind a subscription.',
  category: ['media', 'marketing'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Ghost', url: 'https://ghost.org/' },
    { label: 'Substack', url: 'https://substack.com/' },
    { label: 'Beehiiv', url: 'https://www.beehiiv.com' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Consider how someone finds an old issue after its original email disappears from their inbox.',
  },

  textOverview: {
    title: 'What are readers subscribing to?',
    paragraphs: [
      'A returning reader remembers an essay but has deleted the email. Can they find it on the web, share the correct link and subscribe without creating a duplicate account?',
      'On Ghost, think like the editor of a reference site and organize a series around a permanent topic page. On Substack, follow a recommendation as a new reader and see which issue introduces the publication. In beehiiv, look at how an email campaign brings a subscriber back to a particular installment.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Separate the audience for a public article from the list of people who agreed to receive email.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'ghost': 'Publication',
          'substack': 'Reader network',
          'beehiiv': 'Newsletter operations',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'ghost': 'Web archive',
          'substack': 'In-app discovery',
          'beehiiv': 'Growth campaign',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'ghost',
      pros: ['Run a site and newsletter together'],
      cons: ['A custom publication needs design decisions'],
    },
    {
      slug: 'substack',
      pros: ['Reach readers already browsing publications'],
      cons: ['An in-app relationship may be difficult to move'],
    },
    {
      slug: 'beehiiv',
      pros: ['Manage subscriber growth alongside publishing'],
      cons: ['Source tracking needs consistent campaign labels'],
    },
  ],

  textOverall: {
    title: 'What survives a move?',
    paragraphs: [
      'Publish a sample issue and correct it after sending. Inspect the web version, the original inbox copy and an exported subscriber record. Decide how to notify readers about consequential corrections.',
      'Select an old issue with footnotes, embedded images and a correction. Examine its public URL, the version in the inbox and an exported copy. Account for the work of repairing links and preserving corrections before putting a value on audience growth.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Ghost for a site-led archive, Substack for network discovery or beehiiv for newsletter campaigns. Keep a separate copy of published issues.',
  },
}
