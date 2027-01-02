import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['replit', 'codesandbox', 'stackblitz'] as const

export const replitVsCodesandboxVsStackblitz: ComparisonPageData = {
  slug: 'replit-vs-codesandbox-vs-stackblitz',
  title: 'Replit vs CodeSandbox vs StackBlitz',
  description: 'Compare Replit, CodeSandbox and StackBlitz for sharing a reproducible web app, from browser demos to cloud development environments.',
  category: ['web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Replit', url: 'https://replit.com/' },
    { label: 'CodeSandbox', url: 'https://codesandbox.io/' },
    { label: 'StackBlitz', url: 'https://stackblitz.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A useful reproduction starts in a fresh environment and fails in exactly the way the original app did.',
  },

  textOverview: {
    title: 'Will the bug reproduce outside your laptop?',
    paragraphs: [
      'A bug appears only after a page reload on the server. A browser demo that skips the server will look fine even if the underlying defect remains.',
      'StackBlitz makes sense when a maintainer needs to see a component fail with a particular dependency. Strip the example down to two files. If that makes the bug disappear, keep the server in the investigation. A CodeSandbox environment based on the repository or a running Replit app may preserve the missing condition.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'List every dependency a reviewer needs beyond the source files, including environment variables and a test database.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'replit': 'App building',
          'codesandbox': 'Cloud environments',
          'stackblitz': 'Browser runtime',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'replit': 'Hosted prototype',
          'codesandbox': 'Repository sandbox',
          'stackblitz': 'WebContainer demo',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'replit',
      pros: ['Build a working demonstration with an agent'],
      cons: ['Extra generated code can obscure a small bug'],
    },
    {
      slug: 'codesandbox',
      pros: ['Run a project away from local machine settings'],
      cons: ['Environment configuration travels with the reproduction'],
    },
    {
      slug: 'stackblitz',
      pros: ['Share an interactive JavaScript example'],
      cons: ['Native dependencies need a compatibility check'],
    },
  ],

  textOverall: {
    title: 'What the other developer receives',
    paragraphs: [
      'Pin the runtime and lockfile, replace credentials with fixtures and open the project from a clean account. Time the path from clicking the link to reproducing the bug.',
      'Open the shared link as someone outside the project. Give the recipient one expected result and one failing action. Record whether they can inspect the code, restart the process and reproduce the failure without borrowing your account.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use StackBlitz for an isolated browser example, CodeSandbox for a repository environment and Replit when the deliverable is an app someone can try.',
  },
}
