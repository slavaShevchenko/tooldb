import type { ToolContent } from '~/types/toolContent'

export const slackContent: ToolContent = {
  overview: `A product team can keep release questions in one channel and write the final decision in a short summary. Agree on a naming convention before every project creates its own room. Someone looking for an old decision should have a better clue than the date it happened.

## How Slack works

Marketing teams have #marketing channels, product teams have #product channels, and everyone joins #general for company-wide announcements. Anyone in a channel can start a huddle that others join spontaneously — like walking over to someone's desk rather than scheduling a meeting. Huddles bridge the gap between text messaging and scheduled video calls.

Forms collect information, approvals route to appropriate people, notifications inform stakeholders, and data integrates with other systems. Rather than chronological streams where topics intermingle, Slack organizes replies into threads connected to original messages. Teams find previous decisions, shared documents, and discussion context through search rather than relying on memory or asking colleagues.

Documents, images, and files share directly in channels with preview cards, comments, and version history. Google Docs, Microsoft Office files, and other collaborative documents preview inline, enabling discussion without application switching. The mobile apps provide full functionality on phones and tablets. iOS and Android applications deliver complete Slack experiences including notifications, huddles, file access, and search.

Teams build custom apps for internal workflows, deploy bots for notifications, and extend Slack's capabilities infinitely.`,
  sources: [
    { label: 'Slack website', url: 'https://slack.com' },
  ],
}
