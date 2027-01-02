import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['clickup', 'asana', 'trello', 'jira'] as const

export const clickupVsAsanaVsTrelloVsJira: ComparisonPageData = {
  slug: 'clickup-vs-asana-vs-trello-vs-jira',
  title: 'ClickUp vs Asana vs Trello vs Jira',
  description: 'Compare ClickUp, Asana, Trello and Jira by tracing a late engineering fix through a product launch.',
  category: ['productivity'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'ClickUp', url: 'https://clickup.com/' },
    { label: 'Asana', url: 'https://asana.com/' },
    { label: 'Trello', url: 'https://trello.com/' },
    { label: 'Jira', url: 'https://www.atlassian.com/software/jira' },
  ],

  overview: {
    title: 'At a glance',
    description: 'The important distinction is whether a delay lives on a card, in a dependency or inside a formal verification step.',
  },

  textOverview: {
    title: 'What happens when a launch slips?',
    paragraphs: [
      'The release candidate fails on Thursday. Marketing has a Friday email scheduled. Where will the person sending it see the delay?',
      'A late release has two clocks. Engineers care about the earliest time a fix can be verified. The campaign owner cares about the last time the email can be stopped. Putting Friday on both tasks hides the fact that the person who needs to act first may be outside the development team.',
      'In Jira, trace the issue through the fix, the build and verification. For a release involving several departments, Asana’s dependency view can make the campaign task and its prerequisite visible together. The tricky part of using both is deciding what changes the public launch date. It might be a release manager’s sign-off rather than a developer closing a ticket.',
      'ClickUp can keep the checklist, notes and implementation tasks close to one another. That helps when the same team writes the brief and ships the change. A Trello board may be all a small group needs if somebody moves a single release card and everyone knows what that move means. Once a card stands for several independent deadlines, a list of cards can become hard to interpret.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Start with the team that learns about a release delay last. Its view of the schedule is the one to inspect.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'clickup': 'Team workspace',
          'asana': 'Dependencies',
          'trello': 'Board',
          'jira': 'Issue workflow',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'clickup': 'Task with a linked brief',
          'asana': 'Blocked campaign task',
          'trello': 'Card in a blocked list',
          'jira': 'Bug awaiting verification',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'clickup',
      pros: ['Keep specs close to tasks'],
      cons: ['Different team statuses complicate reporting'],
    },
    {
      slug: 'asana',
      pros: ['Show the order of handoffs'],
      cons: ['Unlinked tasks can hide a delay'],
    },
    {
      slug: 'trello',
      pros: ['See a small queue at a glance'],
      cons: ['A moved card needs context on downstream work'],
    },
    {
      slug: 'jira',
      pros: ['Separate a fix from its acceptance'],
      cons: ['Extra transitions slow simple requests'],
    },
  ],

  textOverall: {
    title: 'How to avoid a second status meeting',
    paragraphs: [
      'Move the fix to Monday without messaging the campaign owner. Ask them to find the new date and identify who can clear the block.',
      'Give each participant one question to answer. Ask engineering what is unverified, ask marketing whether the campaign can go ahead and ask the support lead which customers to warn. They should be able to reach compatible answers without a project manager translating between boards. Keep a note of anything that still needed a chat message.',
      'A split setup is defensible if the handoff is narrow. One linked release record can be easier to maintain than synchronizing every engineering comment with a company-wide plan. Name the person responsible for that link and define what they do when a release is rolled back.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Trello suits a queue everyone watches. Pick Asana for handoffs, ClickUp for specs alongside work or Jira if verification determines release readiness.',
  },
}
