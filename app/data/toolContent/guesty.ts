import type { ToolContent } from '~/types/toolContent'

export const guestyContent: ToolContent = {
  overview: `A guest changes their departure date after cleaning has been scheduled. Follow the change through the property calendar, the cleaner’s instructions and the message to the next guest. One stale instruction can erase the time saved by automatic replies.

## How Guesty works

Automated Messaging handles the repetitive communication that defines vacation rental operations. Booking confirmations, check-in instructions with door codes, mid-stay check-ins, checkout reminders, and review requests trigger automatically based on reservation events. Message templates support variables that personalize communications with guest names, property addresses, and arrival dates. Response templates with one-click replies accelerate handling of common questions without sacrificing personalization.

The Unified Inbox consolidates every guest message from every channel into a single conversation stream. Rather than monitoring multiple host dashboards, property managers see all communications in chronological order with complete history, attached reservations, and quick-reply shortcuts. Internal notes and task assignments enable team collaboration without guests seeing backstage coordination.`,
  sources: [
    { label: 'Guesty website', url: 'https://guesty.com' },
  ],
}
