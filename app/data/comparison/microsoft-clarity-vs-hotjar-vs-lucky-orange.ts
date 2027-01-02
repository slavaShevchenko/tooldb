import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['microsoftclarity', 'hotjar', 'luckyorange'] as const

export const microsoftClarityVsHotjarVsLuckyOrange: ComparisonPageData = {
  slug: 'microsoft-clarity-vs-hotjar-vs-lucky-orange',
  title: 'Microsoft Clarity vs Hotjar vs Lucky Orange',
  description: 'Compare Microsoft Clarity, Hotjar and Lucky Orange when visitors stop halfway through a form.',
  category: ['analytics', 'marketing'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Microsoft Clarity', url: 'https://clarity.microsoft.com/' },
    { label: 'Hotjar', url: 'https://contentsquare.com/hotjar/' },
    { label: 'Lucky Orange', url: 'https://www.luckyorange.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Pair a visible behavior with a way of learning what the visitor expected to happen.',
  },

  textOverview: {
    title: 'What a heatmap cannot explain',
    paragraphs: [
      'A field attracts dozens of clicks. It could be important, broken or simply the place where visitors pause to find a reference number. A heatmap suggests where to look next.',
      'Clarity can help identify sessions where a visitor keeps returning to a field. In Hotjar, ask a short question about the information the form requests. Lucky Orange is worth considering when somebody is available to answer a visitor immediately. Each approach costs a different amount of staff time.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Repeated clicks show where to investigate. A recording or a question to the visitor can help explain why.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'microsoftclarity': 'Behavior review',
          'hotjar': 'Visitor research',
          'luckyorange': 'Live assistance',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'microsoftclarity': 'Heatmap and recording',
          'hotjar': 'Short survey',
          'luckyorange': 'Chat prompt',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'microsoftclarity',
      pros: ['Inspect the interaction around a hotspot'],
      cons: ['A recording cannot establish motivation'],
    },
    {
      slug: 'hotjar',
      pros: ['Ask what information was missing'],
      cons: ['Responses come from a self-selected group'],
    },
    {
      slug: 'luckyorange',
      pros: ['Offer help at the moment of confusion'],
      cons: ['The prompt changes the behavior being measured'],
    },
  ],

  textOverall: {
    title: 'A field that looks broken',
    paragraphs: [
      'Use a sample form with fictitious details. Check masking before collecting sessions. Compare completion after improving the field label, keeping device mix and traffic sources in view.',
      'Suppose a delivery form asks for a building code before explaining why. Watch a few attempts, collect the words visitors use, then change the label. Compare completed deliveries as well as clicks. Fewer clicks could simply mean more people left.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Clarity to locate friction, Hotjar to gather explanations or Lucky Orange if staff can respond while the visitor is present.',
  },
}
