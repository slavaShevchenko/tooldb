import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['deel', 'remote', 'adp', 'rippling'] as const

export const deelVsRemoteVsAdpVsRippling: ComparisonPageData = {
  slug: 'deel-vs-remote-vs-adp-vs-rippling',
  title: 'Deel vs Remote vs ADP vs Rippling',
  description: 'Compare Deel, Remote, ADP and Rippling by tracing a hire from a signed offer to payroll and equipment access.',
  category: ['hr'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Deel', url: 'https://www.deel.com/' },
    { label: 'Remote', url: 'https://remote.com/' },
    { label: 'ADP', url: 'https://www.adp.com/' },
    { label: 'Rippling', url: 'https://www.rippling.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Separate the legal employer, the team running payroll and the person responsible for giving a new hire access.',
  },

  textOverview: {
    title: 'Who handles the first day?',
    paragraphs: [
      'Hiring through your own entity differs from asking a provider to employ someone. Write down who signs, who pays and who arranges equipment for each location.',
      'Consider two hires in the same city. One joins a subsidiary that already runs payroll locally. The other joins a business with no local office or employing entity. The first employer may need a payroll provider and help with reporting. The second may be considering an employer of record arrangement. Comparing two advertised monthly fees without distinguishing those arrangements will give the finance team a misleading budget.',
      'Deel and Remote are useful starting points for comparing employer of record and international payroll services. Ask both to identify the organization named on the local agreement, the people handling employee questions and the dates when funding must arrive. A country appearing on a coverage map is only the first step. Confirm the particular service and employment arrangement you intend to use.',
      'ADP is worth including where a company already operates payroll across established locations and wants a consistent reporting process. Rippling deserves attention when creating an employee record also starts work for IT, finance and the person arranging equipment. Ask whether those extra services are available to the proposed worker in that location.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Identify the local employer before comparing payroll features or estimating the first month’s cost.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'deel': 'Global hiring',
          'remote': 'Employer of record',
          'adp': 'Payroll',
          'rippling': 'Workforce operations',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'deel': 'Contractor onboarding',
          'remote': 'Local hire',
          'adp': 'Pay run',
          'rippling': 'Device assignment',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'deel',
      pros: ['Organize multiple engagement types'],
      cons: ['Country coverage varies by service'],
    },
    {
      slug: 'remote',
      pros: ['Explore hiring without a local payroll team'],
      cons: ['Exceptions may require provider involvement'],
    },
    {
      slug: 'adp',
      pros: ['Build around established payroll operations'],
      cons: ['IT provisioning remains a separate question'],
    },
    {
      slug: 'rippling',
      pros: ['Coordinate HR changes with IT'],
      cons: ['Automation depends on accurate employee records'],
    },
  ],

  textOverall: {
    title: 'Where the handoff can fail',
    paragraphs: [
      'Move a fictional start date past payroll cutoff. Ask each vendor for the revised payslip timing, laptop delivery plan and person responsible for exceptions.',
      'Put the employee’s first week on a calendar. A Monday start may depend on an equipment order placed two weeks earlier, a signed agreement, a payroll record and a bank account check. Give each deadline an owner. If the person misses the first pay run, ask who explains the delay and which correction options are available locally.',
      'For the cost comparison, request an itemized example for one worker over a year. Separate ongoing service fees from deposits, currency conversion, benefits administration and one-off onboarding charges. Have a qualified local adviser review the employment arrangement before relying on a provider’s general description.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Deel and Remote for employment arrangements, ADP for payroll operations and Rippling when onboarding depends on IT handoffs.',
  },
}
