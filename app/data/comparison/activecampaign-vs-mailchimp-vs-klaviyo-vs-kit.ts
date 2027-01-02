import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['activecampaign', 'mailchimp', 'klaviyo', 'kit'] as const

export const activecampaignVsMailchimpVsKlaviyoVsKit: ComparisonPageData = {
  slug: 'activecampaign-vs-mailchimp-vs-klaviyo-vs-kit',
  title: 'ActiveCampaign vs Mailchimp vs Klaviyo vs Kit',
  description: 'Compare ActiveCampaign, Mailchimp, Klaviyo and Kit by mapping what happens when a subscriber buys midway through a campaign.',
  category: ['marketing'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'ActiveCampaign', url: 'https://www.activecampaign.com/' },
    { label: 'Mailchimp', url: 'https://mailchimp.com/' },
    { label: 'Klaviyo', url: 'https://www.klaviyo.com/' },
    { label: 'Kit', url: 'https://kit.com' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Draw two lines on paper, one for lessons and one for promotions. Mark the event that changes each line.',
  },

  textOverview: {
    title: 'Which event should stop an email?',
    paragraphs: [
      'A reader joins a five-part course on Monday and buys the full product on Wednesday. Thursday\'s sales pitch should stop, but the remaining lessons should arrive.',
      'A purchase changes the reason for writing to somebody. It does not necessarily end the relationship. Start by giving the course and the promotion independent schedules. Use the purchase as an exit from the offer and leave the lesson schedule alone. It is easier to understand two short sequences than a single path full of exceptions for people who already paid.',
      'Kit is a natural starting point when the product is the creator’s own course and the most important record is the subscriber. A purchase tag can tell a sequence who already owns the material. Klaviyo makes more sense when the shop supplies a stream of orders and a customer might buy one product in a range. In that case the order line matters as much as the total. Buying the workbook should not automatically end an offer for a workshop.',
      'ActiveCampaign gives a team reasons to invest in conditional paths when a buyer can book a demo, request a quote or purchase directly. Mailchimp can be the simpler editorial choice for a team sending a planned issue to a defined audience. A segment that is correct when an editor prepares a campaign may change before delivery. Check when eligibility is evaluated.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A newsletter audience, a customer order and a course enrollment describe different parts of the same reader’s history.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'activecampaign': 'Automation',
          'mailchimp': 'Campaigns',
          'klaviyo': 'Store activity',
          'kit': 'Creator newsletters',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'activecampaign': 'Conditional branch',
          'mailchimp': 'Audience segment',
          'klaviyo': 'Purchase-triggered flow',
          'kit': 'Subscriber tag',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'activecampaign',
      pros: ['Model several routes through a sequence'],
      cons: ['More paths mean more cases to retest'],
    },
    {
      slug: 'mailchimp',
      pros: ['Reuse a campaign for selected readers'],
      cons: ['Overlapping audiences need careful exclusions'],
    },
    {
      slug: 'klaviyo',
      pros: ['Use order events to change follow-up'],
      cons: ['Late store data can send the wrong message'],
    },
    {
      slug: 'kit',
      pros: ['Separate lesson access from sales pitches'],
      cons: ['Old tags can outlive a promotion'],
    },
  ],

  textOverall: {
    title: 'Two costs that hide in a mailing list',
    paragraphs: [
      'Use two test addresses and buy with one. Inspect the queued messages before the next send. Repeat after a refund to decide whether the buyer should re-enter the promotion.',
      'A list of 4,000 people receiving four issues produces 16,000 scheduled sends in a month. If 300 new subscribers also receive five lessons each, that adds 1,500 messages before any promotions. Estimate both contacts and sends using the same month. Check whether imported inactive contacts, duplicates and transactional messages count toward the plan you would actually buy.',
      'A second cost is maintaining exclusions. If somebody must export yesterday’s orders and remove buyers by hand each morning, add that time to the subscription. Check that the person covering a holiday can identify a delayed store sync before the next promotion goes out.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    furtherReading: {
      intro: 'If you have a large list but send only a few campaigns a year, compare the cost of paying per send with the cost of a monthly subscription. See',
      href: 'https://www.sequenzy.com/blog/best-pay-per-email-platforms',
      label: 'Sequenzy’s guide to pay-per-email platforms',
    },
    description: 'Look at Klaviyo when the store drives decisions, Kit for a newsletter with courses, ActiveCampaign for branching journeys and Mailchimp for recurring campaigns.',
  },
}
