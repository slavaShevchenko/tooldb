import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['oyster', 'papayaglobal', 'multiplier'] as const

export const oysterVsPapayaGlobalVsMultiplier: ComparisonPageData = {
  slug: 'oyster-vs-papaya-global-vs-multiplier',
  title: 'Oyster vs Papaya Global vs Multiplier',
  description: 'Compare Oyster, Papaya Global and Multiplier on global employment, payroll payments and the support path when something changes.',
  category: ['hr', 'finance'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Oyster', url: 'https://www.oysterhr.com/' },
    { label: 'Papaya Global', url: 'https://www.papayaglobal.com' },
    { label: 'Multiplier', url: 'https://www.usemultiplier.com' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Map responsibility for corrections and worker questions alongside the usual payroll timetable.',
  },

  textOverview: {
    title: 'Who resolves an incorrect payslip?',
    paragraphs: [
      'A worker changes bank details after the payroll file is approved. The employer, payroll processor and payment provider may be different organizations. Ask for the handoff in writing.',
      'For an Oyster or Multiplier proposal, ask who employs the worker in the specific country and who handles a late correction. For Papaya Global, draw the route from the local payroll calculation to payment. A company with an existing entity may already have an employer and only need help coordinating the last steps.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Identify the payroll owner, the local escalation route and the person who can authorize a correction.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'oyster': 'Global employment',
          'papayaglobal': 'Workforce payments',
          'multiplier': 'Employer of record',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'oyster': 'New country hire',
          'papayaglobal': 'Payment batch',
          'multiplier': 'Local onboarding',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'oyster',
      pros: ['Explore hiring and payroll support together'],
      cons: ['Service scope varies by country'],
    },
    {
      slug: 'papayaglobal',
      pros: ['Examine how payments reach different worker groups'],
      cons: ['Payment handling alone does not define the employer'],
    },
    {
      slug: 'multiplier',
      pros: ['Evaluate a supported employment arrangement'],
      cons: ['Local exceptions need an escalation contact'],
    },
  ],

  textOverall: {
    title: 'A change after the cutoff',
    paragraphs: [
      'Use fictional details for one location. Request the cutoff time, correction process, employee contact and itemized fees for a returned payment. Compare answers for the exact engagement type.',
      'Use fictional records to rehearse a correction. Identify who verifies the request, who can stop a pending payment and who updates the employee. Ask for the escalation contact and the local cutoff in writing before relying on the proposed process.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Oyster and Multiplier for an employer-of-record requirement. Include Papaya Global for payment coordination across existing operations. Confirm coverage for each country separately.',
  },
}
