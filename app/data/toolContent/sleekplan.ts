import type { ToolContent } from '~/types/toolContent'

export const sleekplanContent: ToolContent = {
  overview: `After redesigning checkout, ask customers one short question where they encountered the change. Group the answers with related requests and publish a note when a fix ships. People who abandoned checkout may never see a survey shown only after purchase.

## How Sleekplan works

Users submit feature requests, vote on ideas from other users, and comment with context about why they need specific features. Public boards create transparency about what the community wants, while private boards enable internal product team discussions without exposing roadmap uncertainty to customers.

The in-app changelog widget bridges the gap between product work and user awareness. Embedded directly in your application, the widget surfaces new features, improvements, and fixes to active users without requiring them to visit a separate changelog page.

## Feedback Boards

Public roadmaps show users what's planned across Now, Next, and Later timeframes, managing expectations while demonstrating active product development. Internal roadmap views let teams track priorities and dependencies without exposing uncertainty to customers. Sleekplan uses AI to categorize incoming feedback, identify duplicate requests, surface trending topics, and generate summaries of community sentiment around specific features.

Integration with development tools connects feedback to implementation. Sleekplan integrates with Jira, Linear, GitHub, and other project management platforms, linking feature requests to actual development work.`,
  sources: [
    { label: 'Sleekplan website', url: 'https://sleekplan.com' },
  ],
}
