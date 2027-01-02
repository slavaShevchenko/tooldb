import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['cursor', 'windsurf', 'githubcopilot'] as const

export const cursorVsWindsurfVsGithubCopilot: ComparisonPageData = {
  slug: 'cursor-vs-windsurf-vs-github-copilot',
  title: 'Cursor vs Windsurf vs GitHub Copilot',
  description: 'Compare Cursor, Windsurf and GitHub Copilot on review boundaries when an agent changes code in several files.',
  category: ['ai', 'web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Cursor', url: 'https://cursor.com/' },
    { label: 'Windsurf', url: 'https://docs.devin.ai/desktop/releases' },
    { label: 'GitHub Copilot', url: 'https://github.com/features/copilot' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Treat every agent change as a proposed patch. The useful unit of comparison is the time to understand and safely accept it.',
  },

  textOverview: {
    title: 'Who reviews the second change?',
    paragraphs: [
      'One request to rename a prop can touch component code, tests, translated labels and a public API. The review should explain why each change belongs in the patch.',
      'In Cursor, sit alongside the edit and stop at the first unrelated file. In Devin Desktop, put the search for old callers in a separate session and give just one session permission to edit. With Copilot on GitHub, write the acceptance criteria into the issue so the person reviewing the pull request can see them too.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Review the changes after the first suggestion. A useful editor makes unintended edits easy to spot.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'cursor': 'Editor agent',
          'windsurf': 'Devin Desktop',
          'githubcopilot': 'GitHub workflow',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'cursor': 'Component refactor',
          'windsurf': 'Concurrent sessions',
          'githubcopilot': 'Issue to pull request',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'cursor',
      pros: ['Keep the patch close to the open project'],
      cons: ['An agent can expand beyond the selected component'],
    },
    {
      slug: 'windsurf',
      pros: ['Separate implementation from investigation'],
      cons: ['Parallel edits can conflict'],
    },
    {
      slug: 'githubcopilot',
      pros: ['Keep discussion attached to the change'],
      cons: ['A reviewer must reconstruct missing local context'],
    },
  ],

  textOverall: {
    title: 'The cost of a small patch',
    paragraphs: [
      'On a disposable branch, rename a prop with a backward-compatible alias. Include a consumer outside the main app. Review the diff for public API breaks before running the suite.',
      'Count the files you had to open to establish that the old name still works. A patch with an explicit compatibility test can be quicker to review than a shorter one that leaves you to infer the behavior.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Cursor for editing alongside an agent and Copilot for GitHub handoffs. Windsurf users should evaluate the current Devin Desktop release and confirm support for their extensions.',
  },
}
