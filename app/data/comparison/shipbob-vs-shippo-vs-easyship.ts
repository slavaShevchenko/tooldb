import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['shipbob', 'shippo', 'easyship'] as const

export const shipbobVsShippoVsEasyship: ComparisonPageData = {
  slug: 'shipbob-vs-shippo-vs-easyship',
  title: 'ShipBob vs Shippo vs Easyship',
  description: 'ShipBob, Shippo and Easyship cover different stages of fulfillment. Compare outsourced storage with shipping software for your own warehouse.',
  category: ['ecommerce'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'ShipBob', url: 'https://www.shipbob.com/' },
    { label: 'Shippo', url: 'https://goshippo.com/' },
    { label: 'Easyship', url: 'https://www.easyship.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Identify where the order waits longest, from inventory allocation to carrier pickup.',
  },

  textOverview: {
    title: 'Who actually packs the box?',
    paragraphs: [
      'A label can be ready in seconds while an order waits until tomorrow for picking. Measure the time from order to carrier scan before changing the part of the process that already works.',
      'ShipBob belongs early in the discussion if the team wants someone else to store and pack goods. Shippo and Easyship are more directly comparable when the team already has a packing bench and wants better shipping options. A warehouse change also moves returns, stock counts and the daily cutoff for new orders.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Buying a shipping label leaves storage, picking and packing to someone else. Identify that person before comparing rates.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'shipbob': 'Fulfillment network',
          'shippo': 'Shipping software',
          'easyship': 'Cross-border shipping',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'shipbob': 'Stored inventory',
          'shippo': 'Carrier label',
          'easyship': 'Destination estimate',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'shipbob',
      pros: ['Delegate physical picking and packing'],
      cons: ['Sending stock out changes replenishment planning'],
    },
    {
      slug: 'shippo',
      pros: ['Compare services while keeping packing in-house'],
      cons: ['Your team still handles the parcel'],
    },
    {
      slug: 'easyship',
      pros: ['Compare international shipping options'],
      cons: ['Estimates depend on accurate parcel and product data'],
    },
  ],

  textOverall: {
    title: 'Measure the wait before dispatch',
    paragraphs: [
      'Price one domestic order, one international parcel and one return. Include storage, packing time, collection, failed deliveries and the cost of receiving returned stock.',
      'Take five orders placed around the cutoff and record the first carrier scan for each. If parcels sit packed overnight, buying labels faster will have little effect. Look at pickup times and staffing before renegotiating the shipping rate.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Investigate ShipBob if shelf space or picking is the constraint. Compare Shippo and Easyship when you want to retain inventory and improve carrier selection.',
  },
}
