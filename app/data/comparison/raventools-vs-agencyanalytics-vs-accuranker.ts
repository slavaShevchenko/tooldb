import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['raventools', 'agencyanalytics', 'accuranker'] as const

export const raventoolsVsAgencyanalyticsVsAccuranker: ComparisonPageData = {
  slug: 'raventools-vs-agencyanalytics-vs-accuranker',
  title: 'Raven Tools vs AgencyAnalytics vs AccuRanker',
  description: 'Raven Tools, AgencyAnalytics and AccuRanker cover different reporting needs. Compare a rank change with the wider campaign story.',
  category: ['marketing', 'analytics'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Raven Tools', url: 'https://raventools.com/' },
    { label: 'AgencyAnalytics', url: 'https://agencyanalytics.com/' },
    { label: 'AccuRanker', url: 'https://www.accuranker.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Decide whether the client needs a finished presentation or enough detail to investigate a single search result.',
  },

  textOverview: {
    title: 'What belongs in a client report?',
    paragraphs: [
      'An agency reports a move from sixth to third place. The client asks which location improved and whether enquiries grew. Each answer needs a different level of detail.',
      'A ranking report has to answer a narrow question precisely. A marketing report often needs to put that answer alongside ad spend, form submissions and booked appointments. The client may only need a few numbers, but the analyst needs to be able to defend each one without reconstructing the month by hand.',
      'Raven Tools combines SEO reporting with material an agency can use to explain the condition of a site. AgencyAnalytics is worth examining when one account manager assembles regular reports from several marketing channels. Build a report for two clients with similar names and different account connections. Make sure a copied layout has not carried over a target, comment or date range from the first account.',
      'AccuRanker is particularly relevant when the dispute is about a keyword, a landing page or a location. A specialist rank tracker may still need to feed a broader report. Ask who will own the connection and whether the client needs to log in to another product to follow the evidence.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Decide whether the client expects search positions, a site diagnosis or a report combining several marketing channels.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'raventools': 'SEO reporting',
          'agencyanalytics': 'Agency dashboards',
          'accuranker': 'Rank tracking',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'raventools': 'Branded SEO report',
          'agencyanalytics': 'Cross-channel KPIs',
          'accuranker': 'Keyword history',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'raventools',
      pros: ['Package search findings for clients'],
      cons: ['The analyst still needs to explain causation'],
    },
    {
      slug: 'agencyanalytics',
      pros: ['Read ad spend beside leads'],
      cons: ['Different attribution windows can mislead'],
    },
    {
      slug: 'accuranker',
      pros: ['Investigate a movement by term'],
      cons: ['Ranking alone omits lead quality'],
    },
  ],

  textOverall: {
    title: 'A gain in position with fewer enquiries',
    paragraphs: [
      'Recreate last month\'s report. Drill down to one keyword, then return to the client summary. Count any manual exports needed to explain the change.',
      'An average ranking can improve because a poorly performing keyword was removed from the tracked list. A contact form can receive fewer leads because a large campaign ended. Preserve the list behind the average and separate paid and organic enquiries before declaring that either result explains the other.',
      'Price the report at the number of clients you expect next quarter. Count tracked terms across locations and devices as well as accounts. Include the half hour an analyst may need to investigate a broken connection before a scheduled delivery.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Pick AccuRanker for rank evidence, Raven Tools for SEO deliverables or AgencyAnalytics when clients expect several channels in one place.',
  },
}
