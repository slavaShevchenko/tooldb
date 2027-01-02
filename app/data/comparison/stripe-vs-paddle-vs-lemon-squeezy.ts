import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['stripe', 'paddle', 'lemonsqueezy'] as const

export const stripeVsPaddleVsLemonSqueezy: ComparisonPageData = {
  slug: 'stripe-vs-paddle-vs-lemon-squeezy',
  title: 'Stripe vs Paddle vs Lemon Squeezy',
  description: 'Compare Stripe and Paddle for a subscription business moving from Lemon Squeezy. Separate billing mechanics from the merchant relationship.',
  category: ['finance', 'ecommerce'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Stripe', url: 'https://docs.stripe.com/payments/managed-payments' },
    { label: 'Paddle', url: 'https://www.paddle.com/' },
    { label: 'Lemon Squeezy', url: 'https://www.lemonsqueezy.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Identify the party selling to the customer and the system keeping track of renewals.',
  },

  textOverview: {
    title: 'Who owns the subscription after migration?',
    paragraphs: [
      'Lemon Squeezy has announced a wind-down. Stripe Billing, Stripe Managed Payments and Paddle describe different responsibilities. Identify the product in the proposal before comparing fees.',
      'With Stripe Billing, map the subscription to the business running the checkout. For Paddle or Stripe Managed Payments, establish who appears as the seller on a real receipt for the proposed arrangement. Existing Lemon Squeezy customers should keep their old receipts handy. A brand name alone tells a support agent very little about where to look for an order.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Record who bills the buyer, who handles refunds and where the next renewal will occur.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'stripe': 'Billing infrastructure',
          'paddle': 'Merchant of record',
          'lemonsqueezy': 'Existing subscriptions',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'stripe': 'Subscription schedule',
          'paddle': 'Software renewal',
          'lemonsqueezy': 'Renewal export',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'stripe',
      pros: ['Choose billing components and evaluate Managed Payments separately'],
      cons: ['Responsibilities differ by Stripe product'],
    },
    {
      slug: 'paddle',
      pros: ['Use a merchant-of-record arrangement for supported sales'],
      cons: ['Product eligibility needs confirmation'],
    },
    {
      slug: 'lemonsqueezy',
      pros: ['Historical order records help reconcile migrations'],
      cons: ['The service is winding down'],
    },
  ],

  textOverall: {
    title: 'Follow one renewal across the move',
    paragraphs: [
      'Model a customer with a discount, an unpaid invoice and a scheduled cancellation. Ask which records transfer, who sends the next receipt and whether the customer must act.',
      'Choose a subscriber with a discount and an upcoming renewal. Record the expected amount, renewal date and access period. Reconcile the first payment against those notes before switching a larger group. Keep a way to investigate refunds on earlier orders.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Shortlist Paddle and Stripe Managed Payments for a merchant-of-record arrangement. Evaluate Stripe Billing for direct control over subscription logic. Reconcile existing Lemon Squeezy renewals before cutover.',
  },
}
