import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['sellfy', 'shopify', 'woocommerce', 'bigcommerce'] as const

export const sellfyVsShopifyVsWooCommerceVsBigCommerce: ComparisonPageData = {
  slug: 'sellfy-vs-shopify-vs-woocommerce-vs-bigcommerce',
  title: 'Sellfy vs Shopify vs WooCommerce vs BigCommerce',
  description: 'A download, a parcel and a wholesale order need different storefronts. Compare Sellfy, Shopify, WooCommerce and BigCommerce by following a sale past checkout.',
  category: ['ecommerce'],
  date: 'September 27, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Sellfy', url: 'https://sellfy.com/' },
    { label: 'Shopify', url: 'https://www.shopify.com/' },
    { label: 'WooCommerce', url: 'https://woocommerce.com/' },
    { label: 'BigCommerce', url: 'https://www.bigcommerce.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'List the items that need a warehouse, the ones buyers can access immediately and any prices that depend on the buyer.',
  },

  textOverview: {
    title: 'Who delivers the order?',
    paragraphs: [
      'A photographer sells a file today and a framed print tomorrow. What happens when the same customer buys both?',
      'A digital order is finished when the buyer can retrieve the correct file. A print order has a longer life. Someone needs an address, a choice of size, a way to send the job to a lab and a record of what actually shipped. A storefront that handles both needs to keep those two promises separate even when it takes one payment.',
      'Sellfy makes sense for the photographer whose normal sale is a download and whose printed range is small. A merchant adding frames, size combinations, several suppliers and in-person sales has a stronger reason to look at Shopify. On either platform, check the exact route by which a paid order reaches the lab. A notification somebody has to copy into another site is still manual work.',
      'A photographer already publishing galleries in WordPress can add WooCommerce to the same installation. That saves a second publishing workflow and creates a new dependency between the gallery and the checkout. BigCommerce becomes more relevant when the studio adds trade accounts, different catalogs or buyer-specific prices. Bring the price list a reseller actually receives to the demo.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A store can take one payment and still need two delivery processes. Decide who is responsible for each.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'sellfy': 'Digital products',
          'shopify': 'Retail',
          'woocommerce': 'WordPress shop',
          'bigcommerce': 'Wholesale',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'sellfy': 'Download link',
          'shopify': 'Stock by location',
          'woocommerce': 'Product page in an existing site',
          'bigcommerce': 'Buyer-specific catalog',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'sellfy',
      pros: ['Sell files from a hosted store'],
      cons: ['Physical orders add a second delivery process'],
    },
    {
      slug: 'shopify',
      pros: ['Keep online and counter sales together'],
      cons: ['Extra apps can complicate refunds'],
    },
    {
      slug: 'woocommerce',
      pros: ['Keep editorial pages and checkout in WordPress'],
      cons: ['Someone must maintain plugin compatibility'],
    },
    {
      slug: 'bigcommerce',
      pros: ['Support business buyers alongside retail'],
      cons: ['Account pricing needs explicit rules'],
    },
  ],

  textOverall: {
    title: 'What the first hundred orders will cost',
    paragraphs: [
      'Order both items, refund only the print and check whether the download still works. Then change the shipping address after payment.',
      'Suppose the studio sells 80 downloads and 20 framed prints in a month. If preparing each print order takes nine minutes, the owner spends three hours on that handoff. Compare the value of those hours with the cost of a connector or the difference between hosting plans. A percentage fee on the full basket can change that calculation again.',
      'Before moving an existing shop, choose a customer who bought last year and needs a fresh copy. Decide where the old receipt, item description and entitlement will live. Importing the customer’s email address is rarely enough to recreate the purchase.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'For a file catalog start with Sellfy. Look at Shopify for a shop with a counter, WooCommerce for an established WordPress site and BigCommerce for negotiated catalogs.',
  },
}
