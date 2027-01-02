import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['descript', 'synthesia', 'heygen', 'premierepro'] as const

export const descriptVsSynthesiaVsHeygenVsPremierePro: ComparisonPageData = {
  slug: 'descript-vs-synthesia-vs-heygen-vs-premiere-pro',
  title: 'Descript vs Synthesia vs HeyGen vs Adobe Premiere Pro',
  description: 'Descript, Synthesia, HeyGen and Premiere Pro solve different parts of a training video update. Start with the footage you already own.',
  category: ['ai', 'media'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Descript', url: 'https://www.descript.com/' },
    { label: 'Synthesia', url: 'https://www.synthesia.io/' },
    { label: 'HeyGen', url: 'https://www.heygen.com/' },
    { label: 'Adobe Premiere Pro', url: 'https://www.adobe.com/products/premiere.html' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Count how many parts of the scene change when a sentence changes, from the presenter\'s mouth to the cursor in the screen capture.',
  },

  textOverview: {
    title: 'Editing footage or replacing a presenter?',
    paragraphs: [
      'One instruction in a training video changes. Is the expensive part finding the sentence, recording a new presenter, translating the delivery or cutting back to a screen recording?',
      'Start with the footage you own. A recorded interview has a particular speaker, pace and expression that you may want to preserve. Editing the transcript in Descript can make the first pass through a long conversation much quicker. Listen to the cut afterward. The right sentence on paper can still start with half a breath or end on an unfinished gesture.',
      'Synthesia and HeyGen are closer to production tools for a presenter-led version of the script. They are worth considering when a policy changes every quarter or a lesson has to be delivered in several languages. A generated presenter can read a new sentence, but somebody still has to check whether the screen beside them shows the right button and whether the translation fits the available time.',
      'Premiere gives an editor a timeline for combining source recordings, close-ups, overlays and sound. That extra control is valuable if the change affects a demonstration in several places. A transcript editor or avatar service can still supply part of the finished sequence. Decide where the master project lives so the next editor knows which version to open.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A revised line of narration can mean a text change, a new take or a fresh render of the presenter.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'descript': 'Transcript editing',
          'synthesia': 'Avatar training',
          'heygen': 'Localization',
          'premierepro': 'Timeline editing',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'descript': 'Interview correction',
          'synthesia': 'Scripted lesson',
          'heygen': 'Translated presenter',
          'premierepro': 'Screen and voice tracks',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'descript',
      pros: ['Use words to locate cuts'],
      cons: ['A clean transcript cut can still look abrupt'],
    },
    {
      slug: 'synthesia',
      pros: ['Update a recurring presenter from a script'],
      cons: ['Screen demonstrations still need fresh captures'],
    },
    {
      slug: 'heygen',
      pros: ['Adapt an existing presentation for another audience'],
      cons: ['Names and timing need native review'],
    },
    {
      slug: 'premierepro',
      pros: ['Control the exact cut between shots'],
      cons: ['Replacing speech requires a usable recording'],
    },
  ],

  textOverall: {
    title: 'Estimate the second revision, too',
    paragraphs: [
      'Change one product name and add a step. Watch the cursor, captions and narration together at normal speed. Count the clips that need manual repair.',
      'Count the versions of the instruction in the final deliverable. A product name can appear in the voice, a lower-third title, captions, a chapter heading and a downloadable transcript. Changing only the audio can leave four out-of-date references. Save an editable source for each one.',
      'For multiple languages, time a review by a fluent speaker against the finished video. A translation can be correct and still arrive after the action it describes. Include those review hours when comparing charges for generated minutes.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Descript suits spoken takes, Premiere Pro suits frame-level edits, Synthesia suits repeatable lessons and HeyGen is worth a translation trial.',
  },
}
