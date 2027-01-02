import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['mondaycom', 'notion', 'basecamp'] as const

export const mondayVsNotionVsBasecamp: ComparisonPageData = {
  slug: 'monday-vs-notion-vs-basecamp',
  title: 'monday.com vs Notion vs Basecamp',
  description: 'Compare monday.com, Notion and Basecamp for client projects that involve changing briefs, deadlines and approvals.',
  category: ['productivity'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'monday.com', url: 'https://monday.com/' },
    { label: 'Notion', url: 'https://www.notion.com/' },
    { label: 'Basecamp', url: 'https://basecamp.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Choose the record the team will treat as authoritative when a client contradicts an earlier instruction.',
  },

  textOverview: {
    title: 'Where does a client decision live?',
    paragraphs: [
      'A client changes the headline after approving a landing page. The writer needs the new wording, while the designer needs to know which version is final.',
      'The problem looks like version control, but it starts with three different things being called “approved.” A client may have approved the wording, an account manager the budget and a designer the page layout. Giving the whole page one green status makes a small copy change look like a new design approval.',
      'On monday.com, try one row per deliverable with a named reviewer and an explicit state for copy. It works well for a producer scanning many client jobs. In Notion, the strongest case is a page where a writer can see the agreed text alongside the brief and the reasons for the change. Decide whether the approval lives on that page or in a related record before sharing a copy.',
      'Basecamp suits a project where the important event is a conversation between an agency and its client. Post the decision where both can refer to it and make a separate to-do for the person changing the page. A team looking for a report across dozens of accounts will still need to decide how to summarize those conversations.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A project record should explain why a decision changed as well as what is due next.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'mondaycom': 'Operations board',
          'notion': 'Shared documentation',
          'basecamp': 'Project communication',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'mondaycom': 'Approval column',
          'notion': 'Brief with a task database',
          'basecamp': 'Message board discussion',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'mondaycom',
      pros: ['Scan approval status across campaigns'],
      cons: ['A status alone omits the rationale'],
    },
    {
      slug: 'notion',
      pros: ['Record the decision beside the draft'],
      cons: ['Long pages can bury an assignment'],
    },
    {
      slug: 'basecamp',
      pros: ['Keep the conversation inside the project'],
      cons: ['A decision still needs a named owner'],
    },
  ],

  textOverall: {
    title: 'The difference between a comment and a decision',
    paragraphs: [
      'Invite a colleague who missed the call. Give them two minutes to find the approved text, the approver and the next deadline.',
      'Try a second change after the designer has started work. Ask the client to withdraw a sentence rather than supply a new one. Check whether an old notification still opens what appears to be the final copy. The ability to comment is useful, but a comment does not automatically supersede an instruction in a brief.',
      'For an agency with rotating freelancers, the client view matters as much as the internal view. Invite a test guest to one project and ask them to locate the agreed version without walking through internal cost estimates or other clients’ files.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use monday.com to track many approvals, Notion when the brief itself is the working document, or Basecamp when client discussion is the main record.',
  },
}
