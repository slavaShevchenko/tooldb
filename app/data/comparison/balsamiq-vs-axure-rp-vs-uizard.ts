import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['balsamiq', 'axure', 'uizard'] as const

export const balsamiqVsAxureRpVsUizard: ComparisonPageData = {
  slug: 'balsamiq-vs-axure-rp-vs-uizard',
  title: 'Balsamiq vs Axure RP vs Uizard',
  description: 'Compare Balsamiq, Axure RP and Uizard for a form that changes depending on an earlier answer.',
  category: ['design', 'ai'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Balsamiq', url: 'https://balsamiq.com/' },
    { label: 'Axure RP', url: 'https://www.axure.com/' },
    { label: 'Uizard', url: 'https://uizard.io/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Choose the least elaborate prototype that can answer the team\'s open design question.',
  },

  textOverview: {
    title: 'How much should a prototype explain?',
    paragraphs: [
      'A business checkout adds an invoice address. A personal checkout hides it. A flat screen can explain the layout, but a usability session may require the form to remember earlier answers.',
      'A Balsamiq sketch is enough to get a decision on which fields belong on the page. A quick Uizard draft helps people discuss the visual order. Axure RP earns its extra setup when the debate turns to what happens to previously entered data as the buyer switches between account types.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A rough wireframe invites structural feedback. A more interactive prototype can expose a problem in a particular sequence.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'balsamiq': 'Wireframe',
          'axure': 'Interaction logic',
          'uizard': 'AI-assisted design',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'balsamiq': 'Screen structure',
          'axure': 'Conditional form',
          'uizard': 'Alternative screens',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'balsamiq',
      pros: ['Discuss hierarchy before visual polish'],
      cons: ['Dynamic behavior needs explanation'],
    },
    {
      slug: 'axure',
      pros: ['Demonstrate changes based on input'],
      cons: ['Complex prototypes take time to maintain'],
    },
    {
      slug: 'uizard',
      pros: ['Explore several visual directions quickly'],
      cons: ['Generated screens can invent requirements'],
    },
  ],

  textOverall: {
    title: 'Try changing your mind twice',
    paragraphs: [
      'Switch from business to personal and back. Ask a participant whether the address should survive. Decide whether the team needs a sketch, two visual alternatives or a working state transition.',
      'Enter a company address, select personal checkout and then go back. Ask the product owner which values should return and which should be submitted. Capture the answer beside the prototype so an engineer can turn it into a test.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Balsamiq for structure, Uizard for visual options and Axure RP when the research question depends on state.',
  },
}
