import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['ashby', 'greenhouse', 'lever'] as const

export const ashbyVsGreenhouseVsLever: ComparisonPageData = {
  slug: 'ashby-vs-greenhouse-vs-lever',
  title: 'Ashby vs Greenhouse vs Lever',
  description: 'Compare Ashby, Greenhouse and Lever when a candidate interviews for one position and becomes a better fit for another.',
  category: ['hr'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Ashby', url: 'https://www.ashbyhq.com/' },
    { label: 'Greenhouse', url: 'https://www.greenhouse.com/' },
    { label: 'Lever', url: 'https://www.lever.co/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Keep the person, the application and the interview decision separate when reviewing a hiring pipeline.',
  },

  textOverview: {
    title: 'A candidate for two roles',
    paragraphs: [
      'A hiring manager passes on a candidate for a lead role but recommends them for a specialist opening. One person now has two applications with different decisions and interview teams.',
      'In Ashby, check how the move affects the report for the first opening. In Greenhouse, decide which interview evidence still applies to the specialist role. In Lever, trace the relationship from the first introduction to the new opportunity. An application can end even while a conversation continues.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'The hiring team needs a shared candidate history and a separate decision for each open role.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'ashby': 'Recruiting analytics',
          'greenhouse': 'Structured hiring',
          'lever': 'Recruiting CRM',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'ashby': 'Pipeline report',
          'greenhouse': 'Interview feedback',
          'lever': 'Prior contact',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'ashby',
      pros: ['Measure movement between stages'],
      cons: ['Transfers can distort conversion totals'],
    },
    {
      slug: 'greenhouse',
      pros: ['Collect evidence against a consistent plan'],
      cons: ['Reused feedback may answer the wrong question'],
    },
    {
      slug: 'lever',
      pros: ['Continue a conversation across openings'],
      cons: ['Old outreach needs current context'],
    },
  ],

  textOverall: {
    title: 'What the candidate receives',
    paragraphs: [
      'Move a fictional candidate between roles. Inspect access to earlier notes, scheduled emails and the monthly applicant count. Check that the first rejection message cannot fire unexpectedly.',
      'Look at the outgoing messages before closing the original application. A rejection arriving just after an invitation makes the team look disorganized. Check that the second recruiter has a clear next action and that the first role still has a meaningful outcome.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Look at Ashby for reporting, Greenhouse for interview structure and Lever for ongoing candidate relationships. Evaluate all three with a transfer between teams.',
  },
}
