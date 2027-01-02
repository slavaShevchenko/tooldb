import type { ToolContent } from '~/types/toolContent'

export const tettraContent: ToolContent = {
  overview: `A team answering the same onboarding question every Monday could turn the accepted answer into a maintained reference. Give it an owner who knows when access instructions change.

## How Tettra works

Tettra serves teams wanting accessible internal documentation that actually gets used rather than forgotten in isolated wikis. Tettra's Slack integration surfaces relevant knowledge pages directly in Slack conversations when team members ask questions or discuss topics.

Tettra's AI assistant understands natural language questions in Slack and provides answers from knowledge base content, reducing repetitive questions and enabling instant access to documented information. Tettra's straightforward editor enables anyone creating knowledge pages without technical expertise or complex formatting.

Tettra integrates with Google Drive, Notion, Confluence, and other tools, enabling importing existing documentation and connecting knowledge across platforms. Tettra enables assigning knowledge owners who verify and update pages periodically, preventing outdated information from persisting.

## Slack Integration

Pre-built templates for onboarding guides, processes, policies, and other common documentation types provide starting points accelerating knowledge creation. Tettra tracks which pages get viewed, popular searches, and questions asked, revealing what information teams need and where knowledge gaps exist.

Full-text search across all knowledge pages enables finding specific information without browsing through categories. The platform's value depends heavily on Slack usage — teams not using Slack extensively receive less benefit from Tettra's signature integration. Tettra focuses on internal team knowledge rather than customer-facing documentation or public knowledge bases.

The Slack-first approach might not suit all communication patterns. Teams primarily using Microsoft Teams, email, or other communication tools receive less value from Tettra's Slack-centric design.`,
  sources: [
    { label: 'Tettra website', url: 'https://tettra.com' },
  ],
}
