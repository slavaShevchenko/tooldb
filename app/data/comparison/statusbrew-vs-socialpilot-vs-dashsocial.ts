import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['statusbrew', 'socialpilot', 'dashsocial'] as const

export const statusbrewVsSocialpilotVsDashsocial: ComparisonPageData = {
  slug: 'statusbrew-vs-socialpilot-vs-dashsocial',
  title: 'Statusbrew vs SocialPilot vs Dash Social',
  description: 'Compare Statusbrew, SocialPilot and Dash Social for a campaign that needs sign-off from a brand, an agency and a creator.',
  category: ['marketing'],
  date: 'October 12, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Statusbrew', url: 'https://statusbrew.com/' },
    { label: 'SocialPilot', url: 'https://www.socialpilot.co/' },
    { label: 'Dash Social', url: 'https://www.dashsocial.com/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Map the people who can approve, replace and withdraw a creative asset after scheduling.',
  },

  textOverview: {
    title: 'Who can stop a scheduled post?',
    paragraphs: [
      'A creator replaces a video after the brand approves the caption. The danger is publishing an approved caption alongside an unseen clip.',
      'A social post has several moving parts. The copy may come from the brand, the video from an outside creator and the destination link from a sales team running a short promotion. A simple approval flag becomes ambiguous when any of those pieces changes. Decide which edits should send a post back for review.',
      'Statusbrew is worth examining for teams that coordinate publishing and engagement across several people. SocialPilot is a practical comparison for an agency managing schedules for multiple clients. Dash Social deserves attention when visual content and creator performance are central to the reporting conversation. Check the exact networks available to your accounts before comparing the calendar views.',
      'Follow one video from the creator’s file to the preview an approver sees. Social networks can crop a thumbnail, truncate the first line or require a different publishing step for a particular post type. A green check on a calendar cannot tell you whether the final frame still contains a legible offer.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A pause needs to cover scheduled posts, drafts awaiting approval and campaigns shared by several profiles.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'statusbrew': 'Approvals',
          'socialpilot': 'Scheduling',
          'dashsocial': 'Creator campaigns',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'statusbrew': 'Client review',
          'socialpilot': 'Account calendar',
          'dashsocial': 'Partner content',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'statusbrew',
      pros: ['Bring reviewers into the publishing process'],
      cons: ['Too many reviewers can delay urgent changes'],
    },
    {
      slug: 'socialpilot',
      pros: ['Organize releases across profiles'],
      cons: ['Similar accounts invite selection errors'],
    },
    {
      slug: 'dashsocial',
      pros: ['Connect creator work to campaign analysis'],
      cons: ['Attribution depends on reliable tagging'],
    },
  ],

  textOverall: {
    title: 'A change five minutes before publication',
    paragraphs: [
      'Replace the asset after approval and inspect the queue. Try pausing the campaign from a phone without canceling next week\'s unrelated posts.',
      'Give the account manager a revised link and ask them to update a single market. The original link should remain on posts for the other markets. Keep track of which scheduled copies inherit the edit and which have to be changed individually. A bulk action that saves ten minutes during setup can be risky during a correction.',
      'For the cost estimate, count the accounts, people who publish, clients who only approve and anyone who needs the performance reports. Those four groups often have different permission needs. An agency should ask how a departed client’s access is removed from historical material.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with Statusbrew for review controls, SocialPilot for scheduling and Dash Social when creator performance shapes the next brief.',
  },
}
