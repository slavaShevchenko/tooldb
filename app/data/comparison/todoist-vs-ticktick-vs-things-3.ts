import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['todoist', 'ticktick', 'things3'] as const

export const todoistVsTicktickVsThings3: ComparisonPageData = {
  slug: 'todoist-vs-ticktick-vs-things-3',
  title: 'Todoist vs TickTick vs Things 3',
  description: 'Compare Todoist, TickTick and Things 3 for shared errands, recurring routines and personal planning on Apple devices.',
  category: ['productivity'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Todoist', url: 'https://www.todoist.com/' },
    { label: 'TickTick', url: 'https://ticktick.com/' },
    { label: 'Things 3', url: 'https://culturedcode.com/things/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Decide which tasks repeat by date, which restart after completion and which belong to someone else.',
  },

  textOverview: {
    title: 'A deadline is different from a habit',
    paragraphs: [
      'A rent reminder stays tied to the first of the month. Watering a plant may depend on when you last did it. Identical repeat labels can conceal different expectations.',
      'Try a shared errand with Todoist, a recurring habit in TickTick and a personal project split across Apple devices in Things. Put one fixed appointment beside each. The deciding question is whether your daily list should show commitments to other people, a record of past routines or only your next actions.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A missed deadline should stay visible. A skipped habit may only need a fresh reminder tomorrow.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'todoist': 'Task management',
          'ticktick': 'Daily routines',
          'things3': 'Personal planning',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'todoist': 'Shared errand',
          'ticktick': 'Habit tracker',
          'things3': 'Mac and iPhone list',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'todoist',
      pros: ['Give a task a visible owner'],
      cons: ['A long shared list needs triage'],
    },
    {
      slug: 'ticktick',
      pros: ['Separate repeated practice from one-off tasks'],
      cons: ['Streaks can distract from the actual outcome'],
    },
    {
      slug: 'things3',
      pros: ['Keep a personal plan across Apple devices'],
      cons: ['Mixed-device households need another handoff'],
    },
  ],

  textOverall: {
    title: 'Finish one task late',
    paragraphs: [
      'Complete a recurring task two days late. Inspect the next date, skip one occurrence and check whether the sequence recovers. Try assigning a separate errand to another person.',
      'Mark the plant watered three days late. Then mark the rent paid on the same day. Inspect the next occurrence of each. One interval can move with completion while the other belongs on a fixed date, and an ambiguous repeat rule can quietly change your plan.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Todoist for shared responsibilities, TickTick for tracked routines and Things for an individual using Apple devices.',
  },
}
