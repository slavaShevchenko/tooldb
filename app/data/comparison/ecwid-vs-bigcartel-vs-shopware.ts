import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['ecwid', 'bigcartel', 'shopware'] as const

export const ecwidVsBigcartelVsShopware: ComparisonPageData = {
  slug: 'ecwid-vs-bigcartel-vs-shopware',
  title: 'Ecwid vs Big Cartel vs Shopware',
  description: 'Compare Ecwid, Big Cartel and Shopware when an existing website needs a shop or a wholesale catalog.',
  category: ['ecommerce'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Ecwid', url: 'https://www.ecwid.com/' },
    { label: 'Big Cartel', url: 'https://www.bigcartel.com/' },
    { label: 'Shopware', url: 'https://www.shopware.com/en/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Choose around the part of the business that already works, whether that is an established site, a small collection or a wholesale catalog.',
  },

  textOverview: {
    title: 'Does the store replace your website?',
    paragraphs: [
      'A ceramics studio sells small batches to the public and cartons to retailers. Retailers expect case sizes and negotiated prices. The studio still needs a simple page for a limited drop.',
      'An Ecwid installation can keep the studio journal and the shop together. Big Cartel makes a useful reference for the smallest public drop, where each piece might sell once. Shopware deserves a separate trial if retailers need their own catalog, quantities and terms. Ask the studio who will maintain those differences.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'An embedded catalog keeps an existing site in the picture. A hosted storefront may take over more of the customer journey.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'ecwid': 'Existing website',
          'bigcartel': 'Artist storefront',
          'shopware': 'Commerce platform',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'ecwid': 'Embedded shop',
          'bigcartel': 'Limited collection',
          'shopware': 'Business buyer catalog',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'ecwid',
      pros: ['Preserve an established site around the store'],
      cons: ['Navigation and checkout need a consistent design'],
    },
    {
      slug: 'bigcartel',
      pros: ['Keep attention on a small product range'],
      cons: ['Wholesale requirements need separate verification'],
    },
    {
      slug: 'shopware',
      pros: ['Model both B2B and consumer sales'],
      cons: ['Complex catalogs require setup and maintenance'],
    },
  ],

  textOverall: {
    title: 'The last six cups',
    paragraphs: [
      'List one vase individually and in a pack of six. Sell the last pack in a test order and check stock, unit pricing and what an unsigned visitor sees.',
      'Give a retailer a draft order for six cups while an individual buys one online. Identify exactly when inventory becomes unavailable to the other buyer. A manual reservation may be adequate for a monthly drop and painful for a busy wholesale desk.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Ecwid fits an established website, Big Cartel suits a small artist release and Shopware merits a closer look for distinct wholesale terms.',
  },
}
