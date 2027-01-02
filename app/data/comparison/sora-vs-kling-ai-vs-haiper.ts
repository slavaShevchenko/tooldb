import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['sora', 'klingai', 'haiper'] as const

export const soraVsKlingAiVsHaiper: ComparisonPageData = {
  slug: 'sora-vs-kling-ai-vs-haiper',
  title: 'Sora vs Kling AI vs Haiper',
  description: 'Sora has been discontinued. Compare the work involved in recreating a shot in Kling AI or Haiper and preserving your original files.',
  category: ['ai', 'media'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Sora', url: 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation' },
    { label: 'Kling AI', url: 'https://kling.ai/' },
    { label: 'Haiper', url: 'https://book.haiper.ai/haiper-video-generator' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Treat the old clip as an asset to preserve and any regenerated footage as a new creative review.',
  },

  textOverview: {
    title: 'Replacing a discontinued video generator',
    paragraphs: [
      'OpenAI lists April 26, 2026 as the end of the Sora app and web experience and September 24, 2026 as the end of the API. A production workflow built around either needs a replacement.',
      'A producer inheriting a Sora project has two separate jobs. First, find the approved master and the original source images. Then decide which shots genuinely need to be remade. A superseded end card is often easy to replace in an editor. A new camera move usually calls for a fresh render.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'An existing clip can be preserved as a file even if the original generation service has closed.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'sora': 'Sora archive',
          'klingai': 'Kling AI',
          'haiper': 'Haiper',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'sora': 'Existing export',
          'klingai': 'New video shot',
          'haiper': 'Video experiment',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'sora',
      pros: ['An exported clip preserves the approved take'],
      cons: ['New generation is unavailable'],
    },
    {
      slug: 'klingai',
      pros: ['Generate imagery and motion in the same service'],
      cons: ['A Sora prompt may produce a different composition'],
    },
    {
      slug: 'haiper',
      pros: ['A documented video workflow gives a starting point'],
      cons: ['Verify live generation and downloads before committing'],
    },
  ],

  textOverall: {
    title: 'How to compare replacement footage',
    paragraphs: [
      'Use a reference frame you own. Rebuild a short camera move and compare the first and last frames, object placement and export quality. Save both the prompt and the resulting file.',
      'Give Kling and Haiper the same delivery brief where access permits. Import each result into the actual timeline and compare frame size, motion at the cut and visible marks. Keep the final file with the project so another service change cannot strand the edit.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Keep an existing approved export if you only need a trim. For a new shot, compare Kling AI and Haiper on a completed download before planning a batch.',
  },
}
