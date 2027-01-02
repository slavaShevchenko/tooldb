import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['neon', 'planetscale', 'mongodbatlas'] as const

export const neonVsPlanetscaleVsMongodbAtlas: ComparisonPageData = {
  slug: 'neon-vs-planetscale-vs-mongodb-atlas',
  title: 'Neon vs PlanetScale vs MongoDB Atlas',
  description: 'Compare Neon, PlanetScale and MongoDB Atlas by migrating a live catalog from one price per product to several regional prices.',
  category: ['web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Neon', url: 'https://neon.com/' },
    { label: 'PlanetScale', url: 'https://planetscale.com/' },
    { label: 'MongoDB Atlas', url: 'https://www.mongodb.com/products/platform' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Write down the queries the app must keep answering while old and new clients coexist.',
  },

  textOverview: {
    title: 'What breaks when a record changes shape?',
    paragraphs: [
      'An old mobile app still expects one price. The new storefront expects a currency and region. Both may be reading the same catalog for months.',
      'On Neon, a branch gives a team somewhere to practice the transition with Postgres. For PlanetScale, start by identifying the database engine and its schema change workflow. With Atlas, write down how the application will read a collection that contains both generations of product documents.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Decide who owns schema changes and how older clients will handle a new required field.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'neon': 'Postgres',
          'planetscale': 'Managed databases',
          'mongodbatlas': 'Document data',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'neon': 'Development branch',
          'planetscale': 'Postgres or Vitess',
          'mongodbatlas': 'Nested price list',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'neon',
      pros: ['Rehearse a schema change on a database branch'],
      cons: ['Branch data needs an access and cleanup policy'],
    },
    {
      slug: 'planetscale',
      pros: ['Select an engine that matches an existing workload'],
      cons: ['Migration procedures depend on the chosen engine'],
    },
    {
      slug: 'mongodbatlas',
      pros: ['Keep related variants in one document'],
      cons: ['Mixed document versions complicate queries'],
    },
  ],

  textOverall: {
    title: 'An old client places an order',
    paragraphs: [
      'Backfill a sample catalog while the old client writes a price. Compare both clients, inspect indexes and rehearse a rollback after the first regional order.',
      'Leave one old client running throughout the rehearsal. Place an order from each version and read both orders back after a rollback. A migration is much easier to judge when you know which price the receipt should show.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Neon\'s branching is useful for rehearsal. Evaluate PlanetScale against the exact engine you need and Atlas when the product document is the natural read unit.',
  },
}
