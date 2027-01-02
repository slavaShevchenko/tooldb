import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['printify', 'printful', 'gelato'] as const

export const printifyVsPrintfulVsGelato: ComparisonPageData = {
  slug: 'printify-vs-printful-vs-gelato',
  title: 'Printify vs Printful vs Gelato',
  description: 'Compare Printify, Printful and Gelato using a real order specification, destination and quality checklist.',
  category: ['ecommerce', 'design'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Printify', url: 'https://printify.com/' },
    { label: 'Printful', url: 'https://www.printful.com/' },
    { label: 'Gelato', url: 'https://www.gelato.com' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Specify the blank item, print size, destination and acceptable variation before comparing quotes.',
  },

  textOverview: {
    title: 'What does a delivered sample cost?',
    paragraphs: [
      'Two identical mockups can hide different fabric weights, print areas and shipping routes. A cheap base item can become the expensive choice after delivery or a replacement.',
      'On Printify, keep the specific provider beside each sample so you can reorder the one you approved. Use a Printful sample as a reference for placement and finish. For Gelato, send the same design to customers in two target regions and ask for photographs taken in daylight.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Specify the blank item, print method and delivery address before comparing a single sample with a full order.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'printify': 'Provider selection',
          'printful': 'Fulfillment',
          'gelato': 'Production network',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'printify': 'Same design across suppliers',
          'printful': 'Sample garment',
          'gelato': 'Regional order',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'printify',
      pros: ['Compare production options for a product'],
      cons: ['Changing provider can alter the result'],
    },
    {
      slug: 'printful',
      pros: ['Review a printed item before listing it'],
      cons: ['A single sample tells little about later batches'],
    },
    {
      slug: 'gelato',
      pros: ['Explore fulfillment close to buyers'],
      cons: ['Routes depend on the product and destination'],
    },
  ],

  textOverall: {
    title: 'A second order tells you more',
    paragraphs: [
      'Use a design with fine lines and a solid color. Price two sizes to the same address. Photograph samples under the same light and measure again after washing.',
      'Wash the first shirt, measure the artwork and place it beside a repeat order. Include replacements and delivery in the cost of each acceptable item. A cheaper blank can become an expensive choice if the second run looks like a different product.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Printify for supplier comparisons, Printful for a sample-led catalog and Gelato for regional fulfillment. Choose on landed cost and repeatability for your specific item.',
  },
}
