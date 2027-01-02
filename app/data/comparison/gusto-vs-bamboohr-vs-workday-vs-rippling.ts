import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['gusto', 'bamboohr', 'workday', 'rippling'] as const

export const gustoVsBamboohrVsWorkdayVsRippling: ComparisonPageData = {
  slug: 'gusto-vs-bamboohr-vs-workday-vs-rippling',
  title: 'Gusto vs BambooHR vs Workday vs Rippling',
  description: 'Compare Gusto, BambooHR, Workday and Rippling when a promotion changes pay, reporting lines, budgets and app access.',
  category: ['hr'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Gusto', url: 'https://gusto.com' },
    { label: 'BambooHR', url: 'https://www.bamboohr.com/' },
    { label: 'Workday', url: 'https://www.workday.com/' },
    { label: 'Rippling', url: 'https://www.rippling.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A promotion has an approval date, an effective date and a payroll cutoff. Keep all three visible during the demo.',
  },

  textOverview: {
    title: 'A promotion across four systems',
    paragraphs: [
      'A promotion is approved in May but starts in July. Updating everything immediately grants access too soon and muddles June reporting.',
      'A job change has several important dates. The employee may hear the news in May, start managing people in July and receive the new pay rate on the first full payroll period after the move. A system that stores only the latest title can make it difficult to explain who approved a purchase in June.',
      'Gusto is relevant when the main concern is getting an accurate US payroll run with the right employee details. BambooHR is a natural starting point when the HR team wants a dependable directory, record history and a manageable approval process. Ask each provider to show how the new salary reaches payroll and who can see it before the change takes effect.',
      'For a company planning headcount across several departments, Workday’s combination of finance and people records is a reason to consider a more involved rollout. Rippling connects employee information to IT and other workplace systems. In that case the interesting question is which changes should happen automatically and which need the new manager to confirm them.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A title change, a pay change and new software permissions can each have a different effective date.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'gusto': 'Payroll',
          'bamboohr': 'HR records',
          'workday': 'HR and finance',
          'rippling': 'HR and IT',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'gusto': 'Compensation change',
          'bamboohr': 'Manager change',
          'workday': 'Cost center',
          'rippling': 'App permissions',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'gusto',
      pros: ['Keep pay changes near payroll'],
      cons: ['Budget approval may happen elsewhere'],
    },
    {
      slug: 'bamboohr',
      pros: ['Give HR a central employee record'],
      cons: ['Downstream tools need current data'],
    },
    {
      slug: 'workday',
      pros: ['Connect workforce decisions to budgets'],
      cons: ['Organizational modeling takes planning'],
    },
    {
      slug: 'rippling',
      pros: ['Link role changes to access'],
      cons: ['Incorrect role rules propagate mistakes'],
    },
  ],

  textOverall: {
    title: 'When two departments share an employee',
    paragraphs: [
      'Schedule a future promotion, then postpone it. Check old and new managers, both budgets and the employee\'s access on either side of the date.',
      'Suppose a manager leaves the old team on June 30 but retains approval for one outstanding project until July 15. Work out how payroll, expense approval and directory reporting should differ during those two weeks. A temporary exception is a useful test of whether administrators can handle ordinary business changes without a separate spreadsheet.',
      'Ask each vendor to show a report as it would have looked on June 15 and another on July 15. Include the time required to configure those reports, train managers and correct mistakes in your estimate of implementation effort.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Gusto fits payroll-led reviews, BambooHR fits employee records, Workday fits financial coordination and Rippling fits access changes.',
  },
}
