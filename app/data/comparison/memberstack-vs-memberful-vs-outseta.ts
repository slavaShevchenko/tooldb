import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['memberstack', 'memberful', 'outseta'] as const

export const memberstackVsMemberfulVsOutseta: ComparisonPageData = {
  slug: 'memberstack-vs-memberful-vs-outseta',
  title: 'Memberstack vs Memberful vs Outseta',
  description: 'Compare Memberstack, Memberful and Outseta across login, subscriptions and access to member-only resources.',
  category: ['ecommerce'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Memberstack', url: 'https://www.memberstack.com/' },
    { label: 'Memberful', url: 'https://memberful.com/' },
    { label: 'Outseta', url: 'https://www.outseta.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Separate the billing event from the moment access should actually change.',
  },

  textOverview: {
    title: 'What happens when membership ends?',
    paragraphs: [
      'A customer cancels on the second day of a paid month. Your policy allows access until month-end. The billing status and the access decision now have different dates.',
      'With Memberstack, trace how your page decides which controls to show a signed-in visitor. For Memberful, begin at the article a subscriber wants to finish. With Outseta, look at the account a support agent sees when that reader writes in. The account can show a cancellation while access is still perfectly valid.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Decide what happens to private resources, past discussions and the member’s profile after cancellation.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'memberstack': 'Website access',
          'memberful': 'Membership integration',
          'outseta': 'Customer lifecycle',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'memberstack': 'Gated page',
          'memberful': 'WordPress content',
          'outseta': 'CRM and account',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'memberstack',
      pros: ['Add member login to a designed site'],
      cons: ['Hidden navigation alone cannot protect a file'],
    },
    {
      slug: 'memberful',
      pros: ['Connect membership to existing publishing tools'],
      cons: ['Permissions must stay synchronized'],
    },
    {
      slug: 'outseta',
      pros: ['Keep account details close to email follow-up'],
      cons: ['Replacing existing systems can create duplicate contacts'],
    },
  ],

  textOverall: {
    title: 'The last evening of membership',
    paragraphs: [
      'Cancel a test membership and open a saved file link from another browser. Repeat after access expires. Check which messages the former member still receives.',
      'Send the reader a link to a saved article just before the term ends. Try it again the next morning from a fresh browser. Check both the message on the page and the explanation support can give without consulting a developer.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Memberstack for a custom front end, Memberful for an existing publication and Outseta when accounts, emails and customer records belong together.',
  },
}
