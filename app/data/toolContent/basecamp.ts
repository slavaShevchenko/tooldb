import type { ToolContent } from '~/types/toolContent'

export const basecampContent: ToolContent = {
  overview: `A client project often loses decisions in long chat threads. Put an approval request in a discussion and link the resulting tasks to it. A month later, someone joining the project should be able to tell why the team chose one version over another.

## How Basecamp works

The current version includes a specific set of tools — Message Board for long-form async discussions, Campfire for real-time chat, Pings for direct messages, Card Table for lightweight kanban, To-dos for task lists, Docs & Files for document storage, Schedule for calendars, and Lineup for cross-project timeline views. There are no complex automations, no custom fields, no advanced reporting, no native time tracking.

Every project gets the same calm set of tools, presented in the same layout, regardless of whether the project is a marketing campaign, a client engagement, or an internal initiative. Campfire and Pings together replace Slack for many teams. Campfire provides persistent real-time chat rooms per project, with a deliberately simple interface that lacks Slack's threads, reactions, emoji, and app integrations. The combination is sufficient for most team communication needs while avoiding the notification fatigue and context switching that plague Slack-heavy organizations.

Posts support rich text, images, file attachments, and threaded comments. The key innovation is that Message Board posts are treated as permanent records rather than ephemeral chat — they appear in project timelines, are searchable, and can be referenced months later.

Rather than measuring progress by percentage complete, Hill Charts measure progress by certainty — a task is either still being figured out or confidently being executed. The model reflects how real projects actually progress and provides managers with useful signals about which tasks are stuck in uncertainty.

## Card Table

Card Table is deliberately simple: columns and cards, drag-and-drop movement, and basic filters. The Client Access feature lets agencies invite clients into specific projects with controlled visibility — clients can see Message Board posts, upload files, and comment on tasks without seeing internal team discussions in other projects.

Docs & Files is Basecamp's document management solution, and it is deliberately basic. Each project gets a single Docs & Files section containing text documents and uploaded files, organized with simple folders. There are no nested pages, no backlinks, no databases, no real wiki functionality. Teams serious about knowledge management pair Basecamp with Notion or Confluence rather than trying to use Docs & Files as a company knowledge base.

Offline support allows continued work without connectivity, with automatic sync when connection returns. Teams needing these capabilities must either accept the limitation or pair Basecamp with specialized tools. The limited integration set reflects Basecamp's philosophy that the platform should replace other tools rather than integrate with them.`,
  sources: [
    { label: 'Basecamp website', url: 'https://basecamp.com' },
  ],
}
