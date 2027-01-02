import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['thrivecart', 'samcart', 'cartflows'] as const

export const thrivecartVsSamcartVsCartflows: ComparisonPageData = {
  slug: 'thrivecart-vs-samcart-vs-cartflows',
  title: 'ThriveCart vs SamCart vs CartFlows',
  description: 'Compare ThriveCart, SamCart and CartFlows for a checkout that sells a course and an optional workbook.',
  category: ['ecommerce', 'marketing'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'ThriveCart', url: 'https://thrivecart.com' },
    { label: 'SamCart', url: 'https://www.samcart.com/' },
    { label: 'CartFlows', url: 'https://cartflows.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Follow each item through the sale and the refund. An optional extra needs an independent access decision.',
  },

  textOverview: {
    title: 'When an order bump goes wrong',
    paragraphs: [
      'A buyer keeps the course but requests a refund for the workbook. The checkout needs to separate the two entitlements so that support can correct the order without locking the buyer out.',
      'Set up the workbook as an optional purchase in ThriveCart and SamCart, then inspect the receipt as a buyer. With CartFlows, include the WooCommerce order and any extension that grants access to the course in the review. The customer will treat these pieces as one transaction even if staff use several dashboards.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'An optional extra should be easy to remove and refund without cancelling the main purchase.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'thrivecart': 'Course sales',
          'samcart': 'Digital checkout',
          'cartflows': 'WooCommerce',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'thrivecart': 'Enrollment offer',
          'samcart': 'Optional add-on',
          'cartflows': 'Store funnel',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'thrivecart',
      pros: ['Build the sale around course access'],
      cons: ['Existing course systems may duplicate enrollment records'],
    },
    {
      slug: 'samcart',
      pros: ['Offer a related product during checkout'],
      cons: ['Too many offers can distract from the original sale'],
    },
    {
      slug: 'cartflows',
      pros: ['Reuse the existing WordPress order system'],
      cons: ['Plugin changes require checkout regression tests'],
    },
  ],

  textOverall: {
    title: 'A support agent processes the refund',
    paragraphs: [
      'Buy both items in a sandbox, refund the workbook and revisit the course. Compare the receipt, access email and order history. Repeat without selecting the add-on.',
      'Ask someone outside the build team to find the workbook charge and explain what will happen to the course. Check the next student login and the revised receipt. A manual step is workable if it is visible to the person handling the request.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Test ThriveCart for a course-led sale, SamCart for checkout offers and CartFlows when WooCommerce already owns the order record.',
  },
}
