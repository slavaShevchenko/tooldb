import type { ToolContent } from '~/types/toolContent'

export const saneboxContent: ToolContent = {
  overview: `Begin with a week of newsletters, receipts and customer replies. Review the filtered folder daily and count how often you rescue a message. The time you spend checking that folder belongs in the comparison with ordinary inbox rules.

## How SaneBox works

The core technology learns which senders and message types matter to you based on your historical behavior — who you reply to, what you open, which folders you move messages to — and applies these patterns automatically to incoming mail. Rather than requiring you to build and maintain complex filter rules, SaneBox observes your actual priorities and sorts accordingly.

SaneLater is the platform's signature folder where low-priority emails accumulate for batch review rather than interrupting your inbox throughout the day. Newsletters, social notifications, promotional emails, and informational messages arrive in SaneLater where you process them during designated review periods rather than reacting to every notification.

Create folders for specific projects, clients, topics, or any categorization that matches your workflow. SaneBox learns which messages belong in each folder based on your sorting behavior and progressively automates the filing process. A consultant might have client-specific folders, a manager might have department folders, and a salesperson might have opportunity-stage folders — all populated automatically.

SaneBlacklist provides one-click unsubscribe and permanent blocking for unwanted senders without navigating to external websites or configuring email client rules. SaneAttachments extracts large attachments to cloud storage with links in the original message, reducing inbox storage consumption while maintaining access.

SaneBox works with any email client — Gmail, Outlook, Apple Mail, mobile apps — because it operates on mail servers rather than specific client software.`,
  sources: [
    { label: 'SaneBox website', url: 'https://sanebox.com' },
  ],
}
