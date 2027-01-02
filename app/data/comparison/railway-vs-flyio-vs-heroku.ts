import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['railway', 'flyio', 'heroku'] as const

export const railwayVsFlyioVsHeroku: ComparisonPageData = {
  slug: 'railway-vs-flyio-vs-heroku',
  title: 'Railway vs Fly.io vs Heroku',
  description: 'Railway, Fly.io and Heroku can host an app. Compare them on workers, process restarts and the operational detail your team wants to own.',
  category: ['web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Railway', url: 'https://railway.com/' },
    { label: 'Fly.io', url: 'https://fly.io/' },
    { label: 'Heroku', url: 'https://www.heroku.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Inventory your processes by lifetime. A web request, an export worker and a nightly task have different failure modes.',
  },

  textOverview: {
    title: 'What keeps running between requests?',
    paragraphs: [
      'A PDF export runs for six minutes. If a release restarts the process halfway through, the customer still expects exactly one finished file.',
      'Railway puts the web service and its dependencies in one project. Fly.io gives you a reason to think about the lifetime of an individual machine. Heroku encourages a split between web and worker processes. In all three designs the browser needs a way to ask about work that outlives the original request.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A background worker that waits for a job has different hosting needs from a page rendered on demand.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'railway': 'Service graph',
          'flyio': 'Virtual machines',
          'heroku': 'Process types',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'railway': 'App plus worker',
          'flyio': 'Fly Machine',
          'heroku': 'Worker dyno',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'railway',
      pros: ['See related services together'],
      cons: ['Independent services need coordinated changes'],
    },
    {
      slug: 'flyio',
      pros: ['Control placement and machine lifecycle'],
      cons: ['More infrastructure choices require operating knowledge'],
    },
    {
      slug: 'heroku',
      pros: ['Scale background processes separately'],
      cons: ['A dyno restart can interrupt local work'],
    },
  ],

  textOverall: {
    title: 'How many exports arrive?',
    paragraphs: [
      'Queue three exports and interrupt the middle one during a test deploy. Check for duplicate notifications, abandoned files and a visible retry count.',
      'Submit the same request twice while the first export is still running. Decide whether the customer should get an existing file or start a fresh job. Compare the work required to make the answer predictable across restarts.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Railway for service wiring, Fly.io for machine control or Heroku for a process-based deployment. Keep job state somewhere a restarted worker can recover it.',
  },
}
