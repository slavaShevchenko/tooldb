import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['gumroad', 'lemonsqueezy', 'payhip'] as const

export const gumroadVsLemonSqueezyVsPayhip: ComparisonPageData = {
  slug: 'gumroad-vs-lemon-squeezy-vs-payhip',
  title: 'Gumroad vs Lemon Squeezy vs Payhip',
  description: 'Compare Gumroad and Payhip for digital sales and plan what to carry over from a Lemon Squeezy store.',
  category: ['ecommerce'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Gumroad', url: 'https://gumroad.com/' },
    { label: 'Lemon Squeezy', url: 'https://www.lemonsqueezy.com/' },
    { label: 'Payhip', url: 'https://payhip.com' },
  ],

  overview: {
    title: 'At a glance',
    description: 'For a new store, compare how customers receive the product. For an existing store, add a plan for purchases made before the switch.',
  },

  textOverview: {
    title: 'Selling a download after Lemon Squeezy',
    paragraphs: [
      'Lemon Squeezy says it is winding down and directs sellers toward Stripe Managed Payments. Existing sellers also have buyers who may return for an old file or receipt.',
      'A Gumroad seller releasing a single download can start with the receipt and follow it back to the file. On Payhip, add a lesson that uses the file and follow the learner into the course. An existing Lemon Squeezy store also has customers who expect their old purchase links to keep working.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A digital sale depends on checkout, file delivery, customer support and a record of what the buyer can access.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'gumroad': 'Digital storefront',
          'lemonsqueezy': 'Legacy sales',
          'payhip': 'Creator store',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'gumroad': 'Single download',
          'lemonsqueezy': 'Purchase history',
          'payhip': 'Course and download',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'gumroad',
      pros: ['Offer a product through a direct sales page'],
      cons: ['An old receipt may still point elsewhere'],
    },
    {
      slug: 'lemonsqueezy',
      pros: ['Past orders help reconcile buyer access'],
      cons: ['The announced wind-down rules out a durable new setup'],
    },
    {
      slug: 'payhip',
      pros: ['Combine downloads with structured lessons'],
      cons: ['Course progress is a separate migration problem'],
    },
  ],

  textOverall: {
    title: 'A buyer returns six months later',
    paragraphs: [
      'Create a sample order and issue a revised file. Verify that an earlier buyer can retrieve it. Before switching, map receipt IDs, refund contacts and customer download rights.',
      'Prepare one record of a full-price purchase, one discounted order and one refund. Decide who should receive the next version, then ask a colleague to identify those people from the export. Keep the delivery instructions with the order history.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Gumroad for a standalone release or Payhip for courses alongside files. Existing Lemon Squeezy users should plan access for past buyers before replacing the checkout.',
  },
}
