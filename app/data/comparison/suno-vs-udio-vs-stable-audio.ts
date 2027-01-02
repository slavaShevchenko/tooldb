import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['suno', 'udio', 'stableaudio'] as const

export const sunoVsUdioVsStableAudio: ComparisonPageData = {
  slug: 'suno-vs-udio-vs-stable-audio',
  title: 'Suno vs Udio vs Stable Audio',
  description: 'Compare Suno, Udio and Stable Audio on song creation, download restrictions and the handoff to an audio workstation.',
  category: ['ai', 'media'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Suno', url: 'https://suno.com/' },
    { label: 'Udio', url: 'https://help.udio.com/en/articles/12683565-changes-associated-with-the-universal-music-group-umg-partnership' },
    { label: 'Stable Audio', url: 'https://stableaudio.com/pricing' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Check the handoff first. An online listening link and a file an editor can mix are different deliverables.',
  },

  textOverview: {
    title: 'Can you get the audio into your editor?',
    paragraphs: [
      'A preview can be enough for a creative meeting. A finished production needs a file in the correct format, a clear permitted use and a way to make revisions after approval.',
      'A writer exploring a vocal idea in Suno can make a decision during playback. A sound editor working with Stable Audio needs a file that sits cleanly under narration. An existing Udio project introduces a separate question about what the account can deliver to a collaborator today.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Before choosing a production tool, check both the downloadable formats and the terms for your planned use.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'suno': 'Song creation',
          'udio': 'Online generation',
          'stableaudio': 'Production tools',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'suno': 'Vocal demo',
          'udio': 'Listening session',
          'stableaudio': 'DAW plugin',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'suno',
      pros: ['Sketch a song as a complete arrangement'],
      cons: ['A finished mix limits independent edits'],
    },
    {
      slug: 'udio',
      pros: ['Compare ideas within the service'],
      cons: ['Udio\'s partnership notice says downloads were disabled'],
    },
    {
      slug: 'stableaudio',
      pros: ['Work inside a supported audio workstation'],
      cons: ['Plugin compatibility and licensing require separate checks'],
    },
  ],

  textOverall: {
    title: 'What reaches the edit suite',
    paragraphs: [
      'Before buying credits, check the current export controls on your account. Confirm the file type, whether separate parts are available and whether the license covers your intended distribution.',
      'Ask the editor to shorten the cue by five seconds and lower it under a spoken line. A complete mix may be enough for that job. If the editor needs to remove a single element, establish exactly which separate files are available before commissioning revisions.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Consider Suno for a song sketch and Stable Audio for a workstation workflow. Exclude Udio from a file-based deadline unless you can confirm export access.',
  },
}
