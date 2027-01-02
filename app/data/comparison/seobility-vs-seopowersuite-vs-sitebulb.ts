import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['seobility', 'seopowersuite', 'sitebulb'] as const

export const seobilityVsSeopowersuiteVsSitebulb: ComparisonPageData = {
  slug: 'seobility-vs-seopowersuite-vs-sitebulb',
  title: 'Seobility vs SEO PowerSuite vs Sitebulb',
  description: 'Compare Seobility, SEO PowerSuite and Sitebulb on turning an audit into a reproducible engineering ticket.',
  category: ['seo', 'marketing'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Seobility', url: 'https://www.seobility.net/en/' },
    { label: 'SEO PowerSuite', url: 'https://www.link-assistant.com/' },
    { label: 'Sitebulb', url: 'https://sitebulb.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Judge the audit by the first ticket an engineer can reproduce without another meeting.',
  },

  textOverview: {
    title: 'Can a developer reproduce the crawl issue?',
    paragraphs: [
      'A crawler finds 900 broken links. If a single faulty footer creates 890 of them, the developer needs one template fix and a list of the exceptions.',
      'Start with the failed destination and work backward. The same incorrect URL might appear in the footer, a manual link in an article and a seasonal banner that only shows on mobile. One fix to the shared footer can solve most of the count while leaving two quite different problems in place.',
      'Seobility is worth looking at for recurring checks that a team wants to revisit between releases. SEO PowerSuite includes WebSite Auditor, which suits an analyst who wants to keep an audit in a desktop project alongside other search work. Sitebulb offers desktop and cloud crawling. Where the crawl runs matters if an internal test site is only accessible from a particular network.',
      'Before comparing the totals, give the tools the same starting URL, allowed paths and treatment of parameters. A calendar with a new link for every future month can consume a large part of a crawl. A filter that hides those URLs can also hide the navigation issue that created them. Keep a record of what you excluded.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A crawl report becomes actionable when the developer can identify a failing template and retest a sample URL.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'seobility': 'Site checks',
          'seopowersuite': 'Desktop audit',
          'sitebulb': 'Crawl analysis',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'seobility': 'Broken links',
          'seopowersuite': 'WebSite Auditor project',
          'sitebulb': 'Link visualization',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'seobility',
      pros: ['Review recurring technical findings'],
      cons: ['Repeated URLs can inflate urgency'],
    },
    {
      slug: 'seopowersuite',
      pros: ['Keep an audit beside other SEO research'],
      cons: ['Local projects need a sharing plan'],
    },
    {
      slug: 'sitebulb',
      pros: ['Explain how pages connect'],
      cons: ['Large diagrams need filtering'],
    },
  ],

  textOverall: {
    title: 'What a developer can fix in one ticket',
    paragraphs: [
      'Crawl a staging site with a known footer error. Hand the export to a developer without an account and ask them to identify a source page and target.',
      'A useful ticket names a page containing the link, the actual destination, the expected destination and the template that generated it. Add a second page that should remain unchanged. A developer can then test both the repair and the boundary of the change without guessing at the scope of a bulk replacement.',
      'After deployment, revisit the original examples and run the same crawl again. A smaller issue count can mean a successful fix, but it can also mean the crawler stopped discovering that section. Compare the number of pages reached as well as the errors.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Trial Seobility for ongoing checks, SEO PowerSuite for a desktop workflow and Sitebulb when explaining site structure is the bottleneck.',
  },
}
