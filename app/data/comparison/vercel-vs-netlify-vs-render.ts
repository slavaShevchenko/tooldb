import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['vercel', 'netlify', 'render'] as const

export const vercelVsNetlifyVsRender: ComparisonPageData = {
  slug: 'vercel-vs-netlify-vs-render',
  title: 'Vercel vs Netlify vs Render',
  description: 'Compare Vercel, Netlify and Render for a web app whose pages depend on background processing.',
  category: ['web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Vercel', url: 'https://vercel.com/' },
    { label: 'Netlify', url: 'https://www.netlify.com/' },
    { label: 'Render', url: 'https://render.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Trace one request beyond the web server to any database, queue or worker it touches.',
  },

  textOverview: {
    title: 'Does the preview match production?',
    paragraphs: [
      'An upload succeeds in a preview, but the thumbnail never appears. The page deployed correctly. A separate worker was supposed to pick up the file.',
      'Vercel and Netlify put a review URL in front of someone who can approve the page. Ask where that preview sends its upload jobs. If Render runs a separate worker, check which version of the message it expects. A new page talking to an old consumer is a common gap in an otherwise polished demo.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Compare the build environment, data connection and recovery path before measuring deployment speed.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'vercel': 'Web deployment',
          'netlify': 'Deploy Previews',
          'render': 'Application services',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'vercel': 'Preview URL',
          'netlify': 'Branch review',
          'render': 'Background worker',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'vercel',
      pros: ['Inspect a proposed change before merging'],
      cons: ['A preview can still point at shared data'],
    },
    {
      slug: 'netlify',
      pros: ['Give collaborators an isolated version to inspect'],
      cons: ['Branch settings can diverge from production'],
    },
    {
      slug: 'render',
      pros: ['Run asynchronous work separately from web requests'],
      cons: ['Worker and web releases need coordination'],
    },
  ],

  textOverall: {
    title: 'A release in two steps',
    paragraphs: [
      'Upload a sample file from a branch preview. Trace the job to its queue, worker and storage bucket. Delete the preview and verify what remains.',
      'Deploy the reader of the new message first. Send an old job and a new one, then roll back the web app. Keep a log of which process handled each file so a missing thumbnail has an owner.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Vercel and Netlify for branch reviews. Include Render when long-running workers are part of the release and test their deployment order explicitly.',
  },
}
