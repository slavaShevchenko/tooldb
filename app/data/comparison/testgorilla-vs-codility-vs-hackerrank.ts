import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['testgorilla', 'codility', 'hackerrank'] as const

export const testgorillaVsCodilityVsHackerrank: ComparisonPageData = {
  slug: 'testgorilla-vs-codility-vs-hackerrank',
  title: 'TestGorilla vs Codility vs HackerRank',
  description: 'Compare TestGorilla, Codility and HackerRank on a hiring exercise that values debugging and explanation alongside passing tests.',
  category: ['hr', 'education'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'TestGorilla', url: 'https://www.testgorilla.com/' },
    { label: 'Codility', url: 'https://www.codility.com/' },
    { label: 'HackerRank', url: 'https://www.hackerrank.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Agree on what partial progress should count for before choosing a scoring system.',
  },

  textOverview: {
    title: 'What should a coding assessment reveal?',
    paragraphs: [
      'An applicant identifies a faulty assumption and adds a useful regression test but runs out of time before finishing the fix. Decide in advance how much that evidence matters.',
      'A TestGorilla assessment can cover several parts of a role before the interview. In Codility, give reviewers the same submitted implementation to examine. In HackerRank, ask the applicant to walk through one decision with an engineer. The time limit matters differently when the job involves debugging an existing service.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Decide how much evidence you need about reasoning, debugging and communication before setting a time limit.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'testgorilla': 'Skills screening',
          'codility': 'Coding evaluation',
          'hackerrank': 'Technical interview',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'testgorilla': 'Role-based assessment',
          'codility': 'Programming task',
          'hackerrank': 'Live coding discussion',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'testgorilla',
      pros: ['Combine several skills in an initial screen'],
      cons: ['Extra tests increase the time burden'],
    },
    {
      slug: 'codility',
      pros: ['Compare solutions against the same problem'],
      cons: ['A score can hide reasoning'],
    },
    {
      slug: 'hackerrank',
      pros: ['Ask about alternatives during a working session'],
      cons: ['Interviewers need a shared rubric'],
    },
  ],

  textOverall: {
    title: 'What counts as a good solution?',
    paragraphs: [
      'Have two engineers independently grade an incomplete solution and a passing but hard-to-maintain one. Check keyboard navigation and how to provide an accommodation before inviting applicants.',
      'Score a complete but brittle answer alongside an incomplete answer with a useful failing test. Ask two reviewers to explain their scores independently. If they disagree about the purpose of the task, changing the assessment platform will leave the disagreement intact.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Consider TestGorilla for a broad screen, Codility for a common programming exercise and HackerRank for a technical discussion. Resolve disagreements in the rubric before using scores.',
  },
}
