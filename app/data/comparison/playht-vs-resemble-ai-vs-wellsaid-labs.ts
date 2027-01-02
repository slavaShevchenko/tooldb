import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['playht', 'resembleai', 'wellsaidlabs'] as const

export const playhtVsResembleAiVsWellsaidLabs: ComparisonPageData = {
  slug: 'playht-vs-resemble-ai-vs-wellsaid-labs',
  title: 'PlayHT vs Resemble AI vs WellSaid Labs',
  description: 'Compare PlayHT, Resemble AI and WellSaid when ongoing narration depends on access to scripts, approved voices and earlier takes.',
  category: ['ai', 'media'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'PlayHT', url: 'https://github.com/playht/text-to-speech-api' },
    { label: 'Resemble AI', url: 'https://www.resemble.ai/' },
    { label: 'WellSaid Labs', url: 'https://www.wellsaid.io/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A production archive needs the words, the approved performance and a way to make the next correction.',
  },

  textOverview: {
    title: 'Replacing a voice production workflow',
    paragraphs: [
      'A training series needs one small correction every quarter. Losing access to the voice or project can turn a five-word change into a full rerecording.',
      'Give WellSaid a paragraph with a product name that readers often mispronounce. In Resemble, pay particular attention to who can use the chosen voice and how approval is recorded. For an older PlayHT project, locate the original audio and the script revisions before promising the client a matching pickup.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A voice sample is only useful for a long project if you can return to it for revisions.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'playht': 'Legacy PlayHT work',
          'resembleai': 'Voice integrity',
          'wellsaidlabs': 'Team narration',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'playht': 'Archived take',
          'resembleai': 'Identity check',
          'wellsaidlabs': 'Training module',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'playht',
      pros: ['Existing audio can preserve continuity'],
      cons: ['Current service access could not be verified'],
    },
    {
      slug: 'resembleai',
      pros: ['Explore detection and watermarking for sensitive audio'],
      cons: ['Verification tools serve a different purpose from editing scripts'],
    },
    {
      slug: 'wellsaidlabs',
      pros: ['Produce spoken versions of repeatable lessons'],
      cons: ['A change in pronunciation can affect timing'],
    },
  ],

  textOverall: {
    title: 'A correction halfway through a sentence',
    paragraphs: [
      'Archive the script and permission record alongside each approved file. Correct a product name in a sample lesson and compare the new sentence against the surrounding takes.',
      'Replace a date and listen to the entire paragraph on headphones. Rhythm and room tone can make a tiny edit obvious. Compare the effort of replacing a phrase with regenerating the paragraph and retiming its captions.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use WellSaid as a starting point for scripted narration and evaluate Resemble AI when voice integrity matters. Avoid planning around PlayHT until access and export are confirmed.',
  },
}
