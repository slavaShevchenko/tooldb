import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['brevo', 'constantcontact', 'aweber'] as const

export const brevoVsConstantContactVsAweber: ComparisonPageData = {
  slug: 'brevo-vs-constant-contact-vs-aweber',
  title: 'Brevo vs Constant Contact vs AWeber',
  description: 'Brevo, Constant Contact and AWeber each send campaigns. The difference for a workshop organizer comes between registration and the event.',
  category: ['marketing', 'communication'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Brevo', url: 'https://www.brevo.com/' },
    { label: 'Constant Contact', url: 'https://www.constantcontact.com' },
    { label: 'AWeber', url: 'https://www.aweber.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'A welcome series runs on time since signup. A workshop reminder runs on the calendar. Decide which clock matters most.',
  },

  textOverview: {
    title: 'A workshop reminder or a newsletter?',
    paragraphs: [
      'An attendee registers hours before a workshop. They need a confirmation straight away and a reminder that matches the session date, even if they missed the newsletter.',
      'A newsletter sent every Thursday is anchored to the publisher’s calendar. A welcome series that starts when a reader signs up is anchored to the individual. A workshop reminder is different again. It belongs to a specific event and needs to make sense to a person registering a month ahead and someone joining two hours before it begins.',
      'Brevo is useful to examine when the registration system also sends a receipt or a text reminder. Identify which messages go through a transactional route and which belong to a marketing audience. With Constant Contact, an organization that already works around scheduled campaigns can start from its recurring event announcement and see how much of the attendee list can be reused.',
      'AWeber is particularly relevant when the workshop is part of a longer subscriber relationship. An instructor can prepare introductory material once and send it as people join. Make the date-specific instructions a distinct part of the workflow. A follow-up set to arrive three days after registration will reach some people after the class is over.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Work out whether the next message follows a calendar date, a signup or an action taken after registration.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'brevo': 'Messaging',
          'constantcontact': 'Events',
          'aweber': 'Newsletter',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'brevo': 'Email and SMS',
          'constantcontact': 'Registration campaign',
          'aweber': 'Welcome sequence',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'brevo',
      pros: ['Plan reminders across channels'],
      cons: ['Consent and cost differ by channel'],
    },
    {
      slug: 'constantcontact',
      pros: ['Coordinate invitations and attendance'],
      cons: ['Repeat sessions need separate attendee lists'],
    },
    {
      slug: 'aweber',
      pros: ['Reuse lessons across signup dates'],
      cons: ['Elapsed time alone cannot schedule a fixed event'],
    },
  ],

  textOverall: {
    title: 'The late registration problem',
    paragraphs: [
      'Register twice with the same address for different dates. Cancel one seat and inspect what remains scheduled.',
      'Draw a line at the point where a reminder becomes redundant. Someone booking ten minutes before the class probably needs the joining link immediately. Sending a confirmation, a reminder and a welcome pitch in the same minute makes it harder to find that link. Give the staff member answering the inbox a way to see what the attendee received.',
      'If there are several sessions, keep the event identifier alongside the subscriber record. A single “registered” tag cannot tell you which event was cancelled or which link a person still needs.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Consider Constant Contact for event logistics, Brevo for mixed channels and AWeber for a course that starts whenever someone signs up.',
  },
}
