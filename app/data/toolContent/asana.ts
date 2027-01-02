import type { ToolContent } from '~/types/toolContent'

export const asanaContent: ToolContent = {
  overview: `A launch brief may belong in both a marketing calendar and a product plan. Keeping one task visible in both places can prevent two owners reporting different dates. Decide who may change the due date and who only needs an update.

## How Asana works

Managers can see at a glance who is overloaded and who has capacity, then drag tasks between team members to rebalance work without losing context. Automated status updates roll up from individual projects, reducing the reporting overhead that typically consumes hours each week.

The Slack integration lets you create tasks directly from messages and receive project updates in channels without switching contexts. Smart status updates use AI to summarize project progress and flag risks automatically. AI-powered workflow suggestions recommend automations based on observed team behavior.

Task comments support threaded discussions with @mentions and file attachments. Project updates provide a structured way to communicate progress to stakeholders without email chains. Offline support lets users continue working without connectivity, with changes syncing when connection returns.`,
  sources: [
    { label: 'Asana website', url: 'https://asana.com' },
  ],
}
