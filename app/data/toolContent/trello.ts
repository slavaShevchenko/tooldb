import type { ToolContent } from '~/types/toolContent'

export const trelloContent: ToolContent = {
  overview: `A small editorial team might use four lists for pitches, drafts, review and publication. Keep the writer and deadline on the card. When review starts taking longer, add a clear owner for that step before adding more lists. A board full of stalled cards needs a decision, not more columns.

## How Trello works

Cards represent individual items — tasks, ideas, pieces of content, or whatever the team needs to track. Cards can hold descriptions, checklists, due dates, attachments, comments, labels, and members. Dragging cards between lists is the primary interaction, and the entire interface is designed around that single gesture.

Rules trigger actions based on card events — for example, automatically moving a card to a "Done" list when all checklist items are completed, or assigning a team member when a specific label is added. Buttons perform multi-step actions with one click — creating cards from templates, moving batches of cards, or updating multiple fields. Scheduled commands run recurring actions like creating weekly report cards or archiving old items.

Popular Power-Ups include Calendar (visualizing due dates), Card Aging (highlighting stale items), Custom Fields (adding structured data to cards), and the official integrations with Google Drive and Slack. Creative teams love Trello because the visual interface aligns with how designers, writers, and marketers think.

Mobile apps for iOS and Android are fast, stable, and feature-complete. The offline mode allows continued work without connectivity, with automatic sync when connection returns. Notifications are well-tuned, avoiding the notification fatigue that plagues more feature-dense platforms.

The Power-Up ecosystem is smaller than the app marketplaces of ClickUp or Asana but well-curated. The single-assignee-per-card limitation frustrates teams where tasks require multiple owners, and workarounds like labels and mentions feel like compromises.`,
  sources: [
    { label: 'Trello website', url: 'https://trello.com' },
  ],
}
