import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['spline', 'rive', 'dora'] as const

export const splineVsRiveVsDora: ComparisonPageData = {
  slug: 'spline-vs-rive-vs-dora',
  title: 'Spline vs Rive vs Dora',
  description: 'Spline, Rive and Dora occupy different points in an interactive design project. Compare the deliverable a developer needs to ship.',
  category: ['design', 'web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Spline', url: 'https://spline.design/' },
    { label: 'Rive', url: 'https://rive.app/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'List the assets to deliver and the application events each one must respond to.',
  },

  textOverview: {
    title: 'A 3D scene, an animated control or a webpage?',
    paragraphs: [
      'A product page might need a rotatable object and a button that reacts to stock levels. The first is a scene. The second needs a reliable connection to application state.',
      'A Spline scene can carry the product demonstration. Rive is worth investigating for an interactive control whose animation depends on application state. Dora enters the picture when the page itself is the finished project. The deliverable might be a scene, a small interactive asset or a complete campaign site.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Pick the deliverable first. A scene, a small interactive asset and a complete website require different handoffs.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'spline': '3D design',
          'rive': 'Runtime animation',
          'dora': 'Existing Dora site',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'spline': 'Interactive object',
          'rive': 'State machine',
          'dora': 'Published design',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'spline',
      pros: ['Compose a scene in the browser'],
      cons: ['Complex geometry can strain slower devices'],
    },
    {
      slug: 'rive',
      pros: ['Bind visual transitions to changing values'],
      cons: ['Runtime integration needs engineering time'],
    },
    {
      slug: 'dora',
      pros: ['An existing page can preserve layout intent'],
      cons: ['Current editor availability could not be verified'],
    },
  ],

  textOverall: {
    title: 'When the object takes a moment to load',
    paragraphs: [
      'Load a mobile test page on a slower device. Turn on reduced motion and navigate by keyboard. Confirm that the price and purchase action remain usable before the visual asset loads.',
      'Open the page on an ordinary phone and try selecting a product before the artwork appears. Make the price and purchase action available during that interval. Compare the work required to provide a still image and a usable reduced-motion experience.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Spline for the object and Rive for a responsive control. For an existing Dora project, verify access and preserve a working copy before commissioning changes.',
  },
}
