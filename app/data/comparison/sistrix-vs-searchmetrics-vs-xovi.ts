import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['sistrix', 'searchmetrics', 'xovi'] as const

export const sistrixVsSearchmetricsVsXovi: ComparisonPageData = {
  slug: 'sistrix-vs-searchmetrics-vs-xovi',
  title: 'Sistrix vs Searchmetrics vs XOVI',
  description: 'Compare SISTRIX, Searchmetrics and XOVI when an old SEO dashboard needs a replacement without losing historical context.',
  category: ['seo', 'marketing'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Sistrix', url: 'https://www.sistrix.com/' },
    { label: 'Searchmetrics', url: 'https://www.conductor.com/' },
    { label: 'XOVI', url: 'https://www.xovi.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Record the market, dates and keyword sample behind each line on the chart before moving historical reports.',
  },

  textOverview: {
    title: 'Can you preserve a visibility baseline?',
    paragraphs: [
      'The Searchmetrics site now directs visitors to Conductor. A historical score in a spreadsheet deserves a definition before it becomes the starting point for a new contract.',
      'A visibility index is a measurement made with a particular set of queries, rankings and weights. Two providers can observe the same domain on the same day and assign quite different values. The difference is especially marked when one provider tracks more of the local or specialist terms that matter to the site.',
      'SISTRIX is a useful place to explore a domain’s relative history in a supported market. XOVI is worth evaluating for a team that wants to manage its own search projects and review competitors alongside them. Ask each to show which keywords and landing pages contributed to an unusual movement. A chart without an underlying set of examples is difficult to explain to a client.',
      'For an old Searchmetrics account, start with the assets you still control. Identify scheduled reports, spreadsheets and dashboards that relied on its data. Conductor can clarify what is available under the current arrangement. A redirected marketing page cannot tell you whether your own saved history, tags or access rights were transferred.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A switch between providers can change the scale of a visibility chart even when rankings stay put.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'sistrix': 'Search visibility',
          'searchmetrics': 'Historical reports',
          'xovi': 'SEO monitoring',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'sistrix': 'Domain index',
          'searchmetrics': 'Legacy export',
          'xovi': 'Keyword project',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'sistrix',
      pros: ['Benchmark competing domains consistently'],
      cons: ['Index movement may differ from conversion trends'],
    },
    {
      slug: 'searchmetrics',
      pros: ['Existing exports preserve earlier reporting periods'],
      cons: ['Current access needs confirmation with Conductor'],
    },
    {
      slug: 'xovi',
      pros: ['Track a selected market over time'],
      cons: ['A different keyword sample breaks continuity'],
    },
  ],

  textOverall: {
    title: 'How to report a break in the series',
    paragraphs: [
      'Export the old region, device, keyword list and dates. Run overlapping reports where possible. Label the switch on the chart instead of splicing different scores into one line.',
      'Choose ten representative queries and record their ranking URLs separately from the index. During an overlap, a stable group of URLs alongside a sudden jump in the new score is a reason to investigate the change of measurement. A consistent loss across both reports deserves closer examination of the site.',
      'Keep the final historical report, the first report from the new provider and a short explanation of the differences. If a bonus or service target depends on the old score, agree on a new baseline before the next reporting period.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Ask Conductor about old data first. Evaluate SISTRIX for domain comparisons and XOVI for project tracking using the same sample queries.',
  },
}
