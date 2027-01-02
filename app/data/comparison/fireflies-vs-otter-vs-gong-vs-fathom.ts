import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['fireflies', 'otterai', 'gong', 'fathom'] as const

export const firefliesVsOtterVsGongVsFathom: ComparisonPageData = {
  slug: 'fireflies-vs-otter-vs-gong-vs-fathom',
  title: 'Fireflies.ai vs Otter.ai vs Gong vs Fathom',
  description: 'Compare Fireflies, Otter, Gong and Fathom on the work that follows a meeting, from finding a quote to coaching a rep.',
  category: ['ai', 'productivity'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Fireflies.ai', url: 'https://fireflies.ai/' },
    { label: 'Otter.ai', url: 'https://otter.ai/' },
    { label: 'Gong', url: 'https://www.gong.io/' },
    { label: 'Fathom', url: 'https://www.fathom.ai/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A summary saves reading time. A link to the original passage lets the next person check an important detail.',
  },

  textOverview: {
    title: 'From spoken promise to follow-up',
    paragraphs: [
      'A customer says “we could sign in June” and the recap says “will sign in June.” Can the next person check the wording without replaying an hour?',
      'A transcript helps answer “what did they say?” A recap answers “what should I do next?” A manager listening for objections across a sales cycle wants a third view. They need to know whether the team addressed a concern on the next call. These are separate jobs even when all three start with the same recording.',
      'Otter is a good starting point when somebody follows the words during the conversation and corrects speaker names afterward. Fireflies is worth considering when several people need to search past discussions and pick up follow-up work. Look for how each handles the phrase “I’ll do it” when two speakers have just been talking over one another.',
      'Fathom is relevant for a colleague sharing a short passage with somebody who missed the call. Gong becomes more compelling when the recording needs to be understood as one moment in a longer deal. A quote from an early exploration can look like a commitment unless the reviewer can see the later call that narrowed its scope.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Decide whether the next person needs a verbatim record, a list of commitments or a coaching example.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'fireflies': 'Meeting archive',
          'otterai': 'Transcript',
          'gong': 'Revenue coaching',
          'fathom': 'Meeting recap',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'fireflies': 'Search across calls',
          'otterai': 'Speaker turns',
          'gong': 'Deal review',
          'fathom': 'Shared highlight',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'fireflies',
      pros: ['Find earlier promises'],
      cons: ['A recording library needs access rules'],
    },
    {
      slug: 'otterai',
      pros: ['Read back the conversation'],
      cons: ['Names can be misattributed'],
    },
    {
      slug: 'gong',
      pros: ['Discuss the call alongside the opportunity'],
      cons: ['Sales context adds little to internal standups'],
    },
    {
      slug: 'fathom',
      pros: ['Point colleagues to a short excerpt'],
      cons: ['Clips can omit a qualification'],
    },
  ],

  textOverall: {
    title: 'What the recipient actually receives',
    paragraphs: [
      'With consenting colleagues, stage a correction halfway through a call. Time how long someone outside the meeting needs to locate the final answer.',
      'Send a sample recap to a second account and open it without the organizer’s permissions. Check whether an invited guest sees a summary, a clip or the full recording. An excerpt intended for a client can contain internal conversation just before or after the selected passage.',
      'Keep a separate record of decisions that need to survive the recording retention period. A link to an expired video is poor evidence of why delivery was delayed, especially if the person who organized the call has left the company.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'For sales coaching try Gong. For quotation checks consider Otter, for an archive Fireflies and for sharing short moments Fathom.',
  },
}
