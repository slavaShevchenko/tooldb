import type { ToolContent } from '~/types/toolContent'

export const upvotyContent: ToolContent = {
  overview: `A public board can collect requests for CSV exports in one place. Read the comments before combining them. A bookkeeper asking for monthly totals and an analyst needing raw event rows could vote for the same title and expect very different results.

## How Upvoty works

Users submit feature requests that other you can upvote, creating visible demand signals for product teams. Product managers, engineers, designers, and support team members can all access feedback and participate in prioritization without per-seat costs that discourage broad team involvement.

Customizable boards let teams tailor the voting experience to their brand and workflow. Teams control board appearance with custom colors, logos, and domains, creating branded feedback portals that feel like part of their product rather than third-party tools. Moderation tools prevent spam and off-topic submissions while maintaining open community participation.

Roadmap and changelog features complete the feedback loop. Public roadmaps show users what's planned based on community votes, demonstrating that feedback drives decisions. Upvoty integrates with Slack, Intercom, Jira, GitHub, and other tools product teams already use. New feedback triggers notifications in relevant channels, feature requests link to development tasks, and shipped features automatically update changelogs.`,
  sources: [
    { label: 'Upvoty website', url: 'https://upvoty.com' },
  ],
}
