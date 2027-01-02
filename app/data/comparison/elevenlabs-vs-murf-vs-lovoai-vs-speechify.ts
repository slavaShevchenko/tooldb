import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['elevenlabs', 'murfai', 'lovoai', 'speechify'] as const

export const elevenlabsVsMurfVsLovoaiVsSpeechify: ComparisonPageData = {
  slug: 'elevenlabs-vs-murf-vs-lovoai-vs-speechify',
  title: 'ElevenLabs vs Murf AI vs Lovo AI vs Speechify',
  description: 'Compare ElevenLabs, Murf, LOVO and Speechify for narrated lessons, voice APIs and listening to documents.',
  category: ['ai', 'media'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'ElevenLabs', url: 'https://elevenlabs.io/' },
    { label: 'Murf AI', url: 'https://murf.ai/' },
    { label: 'Lovo AI', url: 'https://help.lovo.ai/hc/en-us/articles/21884587405977-What-is-the-difference-between-Genny-and-LOVO-Studio' },
    { label: 'Speechify', url: 'https://speechify.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'The first decision is whether the listener needs a player or the producer needs a recording they can distribute.',
  },

  textOverview: {
    title: 'Who needs the recording?',
    paragraphs: [
      'A student listening to notes needs playback controls. A course producer needs an audio file they can revise and publish. These jobs call for different checks.',
      'A listening app lets a reader change speed, pause and return to a paragraph. A production workflow has a different finish line. The editor needs a file in a usable format, a voice that stays consistent between sessions and permission for the context in which the narration will appear. A pleasant preview answers only the first question about sound.',
      'Speechify is a sensible place to start for reading articles and documents aloud. For narration, compare the voice and editing options in ElevenLabs and Murf using a passage from the actual script. A technical course may require repeatable pronunciation of product names. A voice application may care more about the delay before the first sound. Time those separately.',
      'LOVO’s help material describes its Genny editor. That establishes what the product was built to do, but it does not establish that a new project can be created or downloaded today. If a team has existing material there, inventory the audio exports and scripts before promising an update with the same voice.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A listening copy for yourself and a voice track for public distribution have different export and licensing requirements.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'elevenlabs': 'Voice generation',
          'murfai': 'Speech API',
          'lovoai': 'Existing LOVO project',
          'speechify': 'Reading',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'elevenlabs': 'Narrated excerpt',
          'murfai': 'Generated lesson audio',
          'lovoai': 'Saved narration',
          'speechify': 'PDF playback',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'elevenlabs',
      pros: ['Audition synthetic readings of a script'],
      cons: ['Voice permissions depend on the intended use'],
    },
    {
      slug: 'murfai',
      pros: ['Connect narration to content updates'],
      cons: ['Integration takes engineering work'],
    },
    {
      slug: 'lovoai',
      pros: ['Retaining an existing take preserves continuity'],
      cons: ['Current service access could not be verified'],
    },
    {
      slug: 'speechify',
      pros: ['Listen without producing a separate lesson'],
      cons: ['Playback alone does not establish redistribution rights'],
    },
  ],

  textOverall: {
    title: 'Why ten finished minutes can take thirty minutes of generation',
    paragraphs: [
      'Try a paragraph with a surname, a decimal and an abbreviation. Correct just one word and listen for changes in cadence on either side.',
      'An instructor may create a ten-minute draft twice, then replace five two-minute sections during review. That is thirty minutes of generated material for a ten-minute lesson if the provider meters each pass. Check how a correction is charged and whether an unchanged passage can be reused.',
      'Save a clean recording of any pronunciation the speaker approved, with a note about the spelling used to produce it. Keep permission records for voices and source recordings alongside the project. Reusing the same voice in an advertisement can raise different questions from using it in an internal lesson.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Choose Speechify for personal reading. Compare ElevenLabs and Murf on correction time for production. Before relying on LOVO, verify access and export an existing project.',
  },
}
