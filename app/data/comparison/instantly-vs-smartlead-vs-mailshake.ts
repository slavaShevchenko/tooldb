import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['instantly', 'smartlead', 'mailshake'] as const

export const instantlyVsSmartleadVsMailshake: ComparisonPageData = {
  slug: 'instantly-vs-smartlead-vs-mailshake',
  title: 'Instantly vs Smartlead vs Mailshake',
  description: 'Compare Instantly, Smartlead and Mailshake by tracing a reply through multiple campaigns and shared inboxes.',
  category: ['sales', 'marketing'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Instantly', url: 'https://instantly.ai/' },
    { label: 'Smartlead', url: 'https://www.smartlead.ai/' },
    { label: 'Mailshake', url: 'https://mailshake.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A successful cancellation should reach every campaign and the person who owns the next call.',
  },

  textOverview: {
    title: 'Can a reply stop every follow-up?',
    paragraphs: [
      'An existing customer replies to an invitation and asks to stop receiving reminders. A colleague has already added the same person to another list. Which record wins?',
      'In Instantly, start from the campaign that sent the invitation. In Smartlead, look at the reply from the perspective of a teammate managing several inboxes. In Mailshake, check what happens to the follow-up task assigned to the salesperson. A customer who has opted out should disappear from all pending outreach for that purpose.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A reply can arrive in a different inbox from the one that started the campaign. Check what stops the next step.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'instantly': 'Campaign activity',
          'smartlead': 'Shared replies',
          'mailshake': 'Sales engagement',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'instantly': 'Lead record',
          'smartlead': 'Master inbox',
          'mailshake': 'Follow-up task',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'instantly',
      pros: ['Review a contact alongside campaign activity'],
      cons: ['Imported duplicates can obscure prior contact'],
    },
    {
      slug: 'smartlead',
      pros: ['Collect responses from several mailboxes'],
      cons: ['A common inbox still needs an assigned owner'],
    },
    {
      slug: 'mailshake',
      pros: ['Coordinate email with other sales actions'],
      cons: ['An open task can survive a stopped email sequence'],
    },
  ],

  textOverall: {
    title: 'The next import is the real check',
    paragraphs: [
      'Use only internal test addresses. Add the same address twice, record an opt-out and check pending sends, manual tasks and later imports. Confirm a colleague can see what changed.',
      'Use an internal test address and import the old list again a week later. Inspect scheduled messages and open tasks before sending anything. Keep the date and source of the request somewhere the next campaign owner can find.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Instantly for campaign work, Smartlead for centralized replies and Mailshake for sales tasks. Rule out any setup that cannot reliably honor an opt-out.',
  },
}
