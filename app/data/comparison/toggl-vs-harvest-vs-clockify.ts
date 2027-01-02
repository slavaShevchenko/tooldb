import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['toggl', 'harvest', 'clockify'] as const

export const togglVsHarvestVsClockify: ComparisonPageData = {
  slug: 'toggl-vs-harvest-vs-clockify',
  title: 'Toggl vs Harvest vs Clockify',
  description: 'Compare Toggl, Harvest and Clockify on a project where time worked, time billed and time budgeted are different numbers.',
  category: ['productivity', 'finance'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Toggl', url: 'https://toggl.com/' },
    { label: 'Harvest', url: 'https://www.getharvest.com/' },
    { label: 'Clockify', url: 'https://clockify.me/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Keep a record of actual effort even when only part of the job appears on the invoice.',
  },

  textOverview: {
    title: 'Can a timesheet explain the invoice?',
    paragraphs: [
      'A designer records six hours. The client agreement caps the task at four. Management still needs all six hours for estimating the next job.',
      'Toggl Track gives the designer a starting point for recording the work as it happened. In Harvest, follow an approved entry toward the invoice. In Clockify, ask the project lead for a breakdown across the people who contributed. Each person has a good reason to expect a different total.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'The person approving the bill needs to distinguish internal time from work the client agreed to pay for.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'toggl': 'Time analysis',
          'harvest': 'Client invoicing',
          'clockify': 'Team records',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'toggl': 'Project report',
          'harvest': 'Billable entry',
          'clockify': 'Weekly timesheet',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'toggl',
      pros: ['Review how long similar work took'],
      cons: ['A report still needs billing rules'],
    },
    {
      slug: 'harvest',
      pros: ['Move tracked time toward a client invoice'],
      cons: ['A cap requires review before sending'],
    },
    {
      slug: 'clockify',
      pros: ['Collect hours across a team'],
      cons: ['Backfilled entries depend on staff recall'],
    },
  ],

  textOverall: {
    title: 'Keep the extra hours visible',
    paragraphs: [
      'Record the six hours, mark two as nonbillable and revise one entry after approval. Check that internal totals still show the full effort and the client sees only four hours.',
      'Preserve six hours in the internal project record and four on the client bill. Find out who can explain the adjustment a month later. Deleting the difference makes this invoice look right and leaves the next estimate two hours short.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Toggl for estimating, Harvest for time-based invoicing and Clockify for collecting team timesheets.',
  },
}
