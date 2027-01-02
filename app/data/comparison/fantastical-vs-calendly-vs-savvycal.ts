import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['fantastical', 'calendly', 'savvycal'] as const

export const fantasticalVsCalendlyVsSavvycal: ComparisonPageData = {
  slug: 'fantastical-vs-calendly-vs-savvycal',
  title: 'Fantastical vs Calendly vs SavvyCal',
  description: 'Compare Fantastical, Calendly and SavvyCal from both sides of an invitation, including the person choosing a time.',
  category: ['productivity', 'sales'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Fantastical', url: 'https://flexibits.com/fantastical' },
    { label: 'Calendly', url: 'https://calendly.com/' },
    { label: 'SavvyCal', url: 'https://savvycal.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Evaluate the person offering time and the guest choosing it separately.',
  },

  textOverview: {
    title: 'Who needs a better calendar?',
    paragraphs: [
      'A consultant manages two calendars and a client is booking across time zones. The consultant wants to avoid collisions. The client wants to see whether a suggested time fits between meetings.',
      'Fantastical is a useful place to begin when the consultant struggles to see all commitments at once. With Calendly, design a repeatable appointment type that includes preparation time. With SavvyCal, concentrate on how the client finds a gap in their own schedule. Both parties need the same understanding of the final time.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Distinguish choosing a time with an outside guest from protecting a block of time on your own calendar.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'fantastical': 'Personal calendar',
          'calendly': 'Booking automation',
          'savvycal': 'Guest experience',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'fantastical': 'Combined schedule',
          'calendly': 'Scheduling link',
          'savvycal': 'Calendar overlay',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'fantastical',
      pros: ['Inspect commitments before offering time'],
      cons: ['A consolidated view still needs sharing rules'],
    },
    {
      slug: 'calendly',
      pros: ['Let guests choose from available slots'],
      cons: ['Availability rules need review around holidays'],
    },
    {
      slug: 'savvycal',
      pros: ['Compare openings against an existing calendar'],
      cons: ['Guests may prefer to avoid connecting an account'],
    },
  ],

  textOverall: {
    title: 'A reschedule across a clock change',
    paragraphs: [
      'Offer a meeting across a daylight-saving change. Book, reschedule and cancel it from a second time zone. Inspect both calendars for duplicate holds or misleading times.',
      'Move the appointment into a week when the two countries change clocks on different dates. Inspect both invitations and the old slot. Make sure the preparation window moves with the appointment and the original meeting disappears from both calendars.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Choose Fantastical to improve your own calendar view, Calendly for repeatable booking flows and SavvyCal when guests need to compare schedules.',
  },
}
