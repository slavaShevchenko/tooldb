import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['cline', 'aider', 'continue'] as const

export const clineVsAiderVsContinue: ComparisonPageData = {
  slug: 'cline-vs-aider-vs-continue',
  title: 'Cline vs Aider vs Continue',
  description: 'Compare Cline, Aider and Continue by tracing where the coding agent runs, how it changes files and who maintains the setup.',
  category: ['ai', 'web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Cline', url: 'https://cline.bot/' },
    { label: 'Aider', url: 'https://aider.chat/' },
    { label: 'Continue', url: 'https://continue.dev/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'List what lives in the terminal, the editor, a hosted service and your repository. That list doubles as a migration plan.',
  },

  textOverview: {
    title: 'Can you rebuild your coding setup?',
    paragraphs: [
      'A configuration that works on a senior engineer\'s machine needs a second test on a fresh checkout. Credentials, model settings and tool permissions often live outside the repository.',
      'Aider leaves a terminal workflow that a teammate can document alongside the repository. With Cline, the editor, extension and chosen provider all matter to the handoff. For an older Continue setup, separate the configuration in version control from anything that used to live in a hosted account.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Check where the model runs, which account supplies access and which settings travel with the repository.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'cline': 'Coding agent',
          'aider': 'Terminal pairing',
          'continue': 'Open-source agent',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'cline': 'File and terminal actions',
          'aider': 'Git change',
          'continue': 'Existing configuration',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'cline',
      pros: ['Delegate edits and commands together'],
      cons: ['Command approval needs careful defaults'],
    },
    {
      slug: 'aider',
      pros: ['Keep review inside a shell workflow'],
      cons: ['Shell conventions can be unfamiliar to a new team'],
    },
    {
      slug: 'continue',
      pros: ['Source code remains available for inspection'],
      cons: ['Hosted services need rechecking after the Cursor acquisition'],
    },
  ],

  textOverall: {
    title: 'A second machine',
    paragraphs: [
      'Use a sample project with no credentials. Ask for one failing test and a fix. Review every command and restore the original state without relying on chat history.',
      'Give a new contributor the setup notes and a tiny failing test. Record each undocumented prompt, login and local setting. If a departing colleague owns the only working configuration, preserve those decisions before standardizing on the same interface.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Aider fits a terminal-first team. For Cline, check current support following its Replit announcement. For Continue, budget for maintaining any workflow that depends on a retired service.',
  },
}
