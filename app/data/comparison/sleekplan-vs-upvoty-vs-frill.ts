import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['sleekplan', 'upvoty', 'frill'] as const

export const sleekplanVsUpvotyVsFrill: ComparisonPageData = {
  slug: 'sleekplan-vs-upvoty-vs-frill',
  title: 'Sleekplan vs Upvoty vs Frill',
  description: 'Compare Sleekplan, Upvoty and Frill from the first product suggestion to the release announcement.',
  category: ['productivity', 'community'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Sleekplan', url: 'https://sleekplan.com/' },
    { label: 'Upvoty', url: 'https://upvoty.com/' },
    { label: 'Frill', url: 'https://frill.co/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Ask whether the bottleneck is understanding a request, gathering votes or explaining the release.',
  },

  textOverview: {
    title: 'What happens to duplicate requests?',
    paragraphs: [
      'Three customers ask for PDF export. One needs invoices, another wants charts and the third needs accessible documents. Combining all votes too early hides the difference.',
      '“Export to PDF” describes an output rather than the reason somebody needs it. A finance user may need a signed invoice with a stable number. A project lead wants a chart that fits on one page. Another customer needs a document a screen reader can navigate. A single highly voted item can conceal all three jobs.',
      'Sleekplan is worth exploring when feedback arrives while somebody is using the product and you want to ask a follow-up question in context. Upvoty provides a way to collect ideas and votes around a public roadmap. Frill is particularly relevant to a small product team that wants to connect suggestions with announcements about what changed.',
      'Try writing the release note before merging the suggestions. If “you can now download an invoice from your account” would disappoint two of the three people who asked for a PDF, keep their requests distinct. A shared theme can still help a product manager see the wider demand without treating every vote as a promise to ship the same feature.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'An idea can have a single roadmap entry and many customers who expect a reply.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'sleekplan': 'In-app research',
          'upvoty': 'Feedback board',
          'frill': 'Release updates',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'sleekplan': 'Follow-up survey',
          'upvoty': 'Feature votes',
          'frill': 'Announcement',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'sleekplan',
      pros: ['Ask users about the missing output'],
      cons: ['Survey respondents can skew toward active users'],
    },
    {
      slug: 'upvoty',
      pros: ['Make repeated interest visible'],
      cons: ['Votes hide differences in scope'],
    },
    {
      slug: 'frill',
      pros: ['Explain what shipped alongside the roadmap'],
      cons: ['An announcement can overpromise partial support'],
    },
  ],

  textOverall: {
    title: 'What a vote represents',
    paragraphs: [
      'Enter the three requests and ship invoice export only. See which subscribers would be notified and whether the remaining work still appears open.',
      'One customer with 25 colleagues can produce more votes than ten small businesses. Keep the number of accounts, the number of people and the reason each group requested the feature separate where possible. Ask a product manager to explain which decision would change if those measures disagree.',
      'When an idea ships, check what happens to people who commented before it was split or merged. A precise update to the right group is usually worth more than a release announcement sent to everyone who ever used the original phrase.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Sleekplan to clarify demand, Upvoty to organize suggestions and Frill to communicate changes. Keep the original customer examples attached to the decision.',
  },
}
