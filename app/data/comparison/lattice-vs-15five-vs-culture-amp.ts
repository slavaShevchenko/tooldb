import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['lattice', '15five', 'cultureamp'] as const

export const latticeVs15fiveVsCultureAmp: ComparisonPageData = {
  slug: 'lattice-vs-15five-vs-culture-amp',
  title: 'Lattice vs 15Five vs Culture Amp',
  description: 'Compare Lattice, 15Five and Culture Amp on performance reviews, manager check-ins and team feedback.',
  category: ['hr'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Lattice', url: 'https://lattice.com/' },
    { label: '15Five', url: 'https://www.15five.com/' },
    { label: 'Culture Amp', url: 'https://www.cultureamp.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Separate evidence about individual work from feedback about the wider organization.',
  },

  textOverview: {
    title: 'Can a review explain the last six months?',
    paragraphs: [
      'A manager remembers last week\'s launch but forgets three months of mentoring. A useful review process needs evidence gathered over time and a clear boundary around confidential feedback.',
      'In Lattice, bring examples from the review period into a discussion of goals. In 15Five, see which observations from regular check-ins would help the next coaching conversation. For Culture Amp, ask how a wider pattern in survey results could guide a team decision without identifying individual respondents.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A useful review connects feedback to specific work while keeping sensitive notes within the intended audience.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'lattice': 'Performance cycle',
          '15five': 'Manager routine',
          'cultureamp': 'Employee experience',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'lattice': 'Goal review',
          '15five': 'Weekly check-in',
          'cultureamp': 'Engagement survey',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'lattice',
      pros: ['Organize objectives and review conversations'],
      cons: ['Stale goals can reward outdated priorities'],
    },
    {
      slug: '15five',
      pros: ['Capture examples while work is fresh'],
      cons: ['Repetitive prompts can become busywork'],
    },
    {
      slug: 'cultureamp',
      pros: ['Identify patterns across a group'],
      cons: ['Small groups can make responses identifiable'],
    },
  ],

  textOverall: {
    title: 'Three different audiences',
    paragraphs: [
      'Create a sample employee who changes managers mid-cycle. Check which goals transfer, who sees previous notes and whether anonymous survey results remain separate from individual reviews.',
      'Write one private coaching note, one example of work suitable for a formal review and one comment about the team. Map who should read each item and when. Inspect the employee view before inviting the whole company to contribute.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Lattice for reviews, 15Five for a coaching routine or Culture Amp for engagement research. Define the audience for each type of feedback before rollout.',
  },
}
