import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['supabase', 'firebase', 'appwrite'] as const

export const supabaseVsFirebaseVsAppwrite: ComparisonPageData = {
  slug: 'supabase-vs-firebase-vs-appwrite',
  title: 'Supabase vs Firebase vs Appwrite',
  description: 'Compare Supabase, Firebase and Appwrite by modeling who can read a shared document after someone leaves a team.',
  category: ['web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Supabase', url: 'https://supabase.com/' },
    { label: 'Firebase', url: 'https://firebase.google.com/' },
    { label: 'Appwrite', url: 'https://appwrite.io/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Draw the relationships among people, organizations, documents and files before comparing backend services.',
  },

  textOverview: {
    title: 'What happens when a member leaves?',
    paragraphs: [
      'A user can belong to two organizations at once. Removing them from one should leave the other intact, including attachments and old links.',
      'In Supabase, sketch the membership table and the rows a query should return. In Firestore, draw the paths a client actually reads, including any copies of organization names. In Appwrite, map the same people to teams and list the resources each team should see. This exercise often changes the proposed data model.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A working login is only part of membership. Check database permissions and access to stored files separately.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'supabase': 'Postgres',
          'firebase': 'Firebase services',
          'appwrite': 'Backend services',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'supabase': 'Membership table',
          'firebase': 'Firestore document',
          'appwrite': 'Account and storage',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'supabase',
      pros: ['Express relationships with SQL'],
      cons: ['Access policies must cover every exposed path'],
    },
    {
      slug: 'firebase',
      pros: ['Keep application data close to client SDKs'],
      cons: ['Duplicated membership fields can drift'],
    },
    {
      slug: 'appwrite',
      pros: ['Combine authentication, files and functions'],
      cons: ['File permissions need attention alongside records'],
    },
  ],

  textOverall: {
    title: 'The awkward case is a former member',
    paragraphs: [
      'Create two test teams and a shared user. Revoke one membership, reload a cached page and try opening an old attachment. Check the other organization still works.',
      'Keep a second organization open in a separate window. The user should still see its project list and receive updates there. A blanket account suspension could pass the first half of the exercise and still be the wrong result.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Pick Supabase for relational modeling, evaluate Firestore for document-oriented clients and try Appwrite when a bundled set of backend services fits the application.',
  },
}
