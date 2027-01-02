import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['dashthis', 'swydo', 'oviond', 'reportei'] as const

export const dashthisVsSwydoVsOviondVsReportei: ComparisonPageData = {
  slug: 'dashthis-vs-swydo-vs-oviond-vs-reportei',
  title: 'DashThis vs Swydo vs Oviond vs Reportei',
  description: 'Compare DashThis, Swydo, Oviond and Reportei for monthly client reporting when one data source falls behind.',
  category: ['marketing', 'analytics'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'DashThis', url: 'https://dashthis.com/' },
    { label: 'Swydo', url: 'https://www.swydo.com/' },
    { label: 'Oviond', url: 'https://www.oviond.com/' },
    { label: 'Reportei', url: 'https://reportei.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Look for a report that distinguishes a missing connection from a genuinely poor sales day.',
  },

  textOverview: {
    title: 'A reusable dashboard that survives a bad import',
    paragraphs: [
      'A report shows zero sales on Monday. Before anyone cuts the campaign budget, the account manager needs to distinguish an empty day from a failed refresh.',
      'A dashboard can be beautifully consistent while one account silently reports last week’s data. Put a source date, reporting period and account identifier beside the most important numbers in a sample report. Ask someone who did not configure it to decide whether Monday’s sales figure is safe to send to a client.',
      'DashThis is worth examining for a repeatable client dashboard with a familiar layout. Swydo is relevant when the agency also wants to monitor campaign performance between reporting dates. Oviond provides a way to explore reporting layouts across connected data sources. Reportei is a useful comparison for teams explaining activity across several social and marketing channels.',
      'Make the sample accounts genuinely different. One client counts form submissions and the other counts qualified leads after a phone call. Reusing the same chart heading on both reports can hide a large change in meaning. A report needs a way to preserve local definitions even when the agency updates the central layout.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Look for the point where a disconnected account becomes visible to the person preparing the report.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'dashthis': 'Repeatable reports',
          'swydo': 'Monitoring',
          'oviond': 'Dashboard setup',
          'reportei': 'Social reporting',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'dashthis': 'KPI widgets',
          'swydo': 'Campaign target',
          'oviond': 'Source template',
          'reportei': 'Channel summary',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'dashthis',
      pros: ['Reuse layouts across accounts'],
      cons: ['Copied filters can point to the wrong client'],
    },
    {
      slug: 'swydo',
      pros: ['Watch performance between reports'],
      cons: ['Seasonality can make targets noisy'],
    },
    {
      slug: 'oviond',
      pros: ['Start from a standard set of metrics'],
      cons: ['Custom definitions still need checking'],
    },
    {
      slug: 'reportei',
      pros: ['Present multiple social results together'],
      cons: ['Networks count interactions differently'],
    },
  ],

  textOverall: {
    title: 'A missing day changes the story',
    paragraphs: [
      'Duplicate a sample report for a second brand. Leave one connection unconfigured and check the exported document for missing data, old logos and stale annotations.',
      'A campaign spending 700 over seven days with 70 orders averages 10 per order. If the ad account refreshes normally but the final ten orders fail to arrive, the report shows about 11.67 per order. A recommendation to cut spend would be premature. Check the source timestamps and validate the period in the original platform.',
      'Test a recovery before scheduling distribution. Find out who can repair a connection, rerun a report for a closed period and identify which clients received an incomplete version. Include that work when comparing the cost of each client account.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare DashThis and Oviond on setup time, Swydo on monitoring and Reportei on explaining social results to clients.',
  },
}
