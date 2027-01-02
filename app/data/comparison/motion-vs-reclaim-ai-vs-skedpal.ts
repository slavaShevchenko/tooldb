import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['motion', 'reclaimai', 'skedpal'] as const

export const motionVsReclaimAiVsSkedpal: ComparisonPageData = {
  slug: 'motion-vs-reclaim-ai-vs-skedpal',
  title: 'Motion vs Reclaim.ai vs SkedPal',
  description: 'Compare Motion, Reclaim and SkedPal when an urgent meeting takes away the only open hour before a deadline.',
  category: ['productivity', 'ai'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Motion', url: 'https://www.usemotion.com/' },
    { label: 'Reclaim.ai', url: 'https://reclaim.ai/' },
    { label: 'SkedPal', url: 'https://www.skedpal.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Write down which blocks can move, which can split and which need another person to be available.',
  },

  textOverview: {
    title: 'Where does an interrupted task go?',
    paragraphs: [
      'Your calendar has two free half-hours. A proposal needs one uninterrupted hour and a manager needs ten minutes to review it. Total free time alone gives a misleading answer.',
      'Motion is a useful candidate when tasks have deadlines and a project owner. Reclaim is worth trying when recurring focus time keeps losing out to meetings. In SkedPal, explore the rules for when particular kinds of work belong. A writer may have plenty of gaps in the afternoon and still need a clear morning.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A calendar can move unfinished work automatically or leave the next decision with you. Try both on a crowded day.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'motion': 'Project scheduling',
          'reclaimai': 'Calendar protection',
          'skedpal': 'Priority planning',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'motion': 'Deadline task',
          'reclaimai': 'Recurring habit',
          'skedpal': 'Preferred work window',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'motion',
      pros: ['Place project work into a calendar'],
      cons: ['Unrealistic duration estimates distort the day'],
    },
    {
      slug: 'reclaimai',
      pros: ['Reserve room for routine work'],
      cons: ['Flexible blocks can compete with urgent requests'],
    },
    {
      slug: 'skedpal',
      pros: ['Plan around changing priorities'],
      cons: ['Detailed constraints require maintenance'],
    },
  ],

  textOverall: {
    title: 'A meeting arrives halfway through planning',
    paragraphs: [
      'Add a meeting over the proposal slot, then shorten the deadline. Look for an explicit conflict and verify that the review still follows the draft.',
      'Book the first part of the proposed writing block. Watch which task moves, whether the deadline is still possible and what colleagues can see. Count the manual calendar repairs you have to make by the end of the week.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Motion for project deadlines, Reclaim for recurring protected time or SkedPal for personal scheduling constraints. Reject a plan that quietly splits indivisible work.',
  },
}
