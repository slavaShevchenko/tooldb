import type { ToolContent } from '~/types/toolContent'

export const googlechatContent: ToolContent = {
  overview: `A team preparing a launch can keep discussion in a project space and link to a single working document. Check document permissions before inviting a contractor. Seeing a message about a file does not necessarily mean the recipient can open it.

## How Google Chat works

Chat appears alongside Gmail in the same interface, enabling quick conversations without application switching. Google Docs, Sheets, and Slides embed as collaborative Smart Canvas elements within chats. Teams create Spaces for ongoing projects, maintaining conversation history and context that gets lost in ephemeral chat messages.

Conversations transition to Google Meet video calls with one click — no meeting links, no scheduling, no application switching. Google Docs, Sheets, and Slides embed directly in Chat conversations, so teams can collaborate on documents without leaving the conversation context. Meeting notes, project trackers, and planning documents live alongside the discussions that created them.

Chat appears in Gmail's sidebar, enabling quick conversations while managing email. Users switch between email and chat based on communication needs — email for formal, async communication and chat for quick, informal interaction. Google Chat connects with project management tools, CI/CD systems, monitoring platforms, and other workplace applications. Bots post notifications, enable commands, and provide information within conversations.

## Spaces

Users search across all conversations and Spaces to find previous discussions, shared files, or decisions. Messages organize into threads keeping related conversations together rather than chronological streams where topics intermingle. Private conversations between individuals or small groups complement Spaces for focused discussions. DMs handle quick questions, sensitive topics, or conversations not relevant to broader teams.

Teams with complex communication automation needs might find Chat limiting. The platform's deep Google Workspace integration provides natural communication for organizations already using Google's tools. For Google Workspace customers, Chat provides team messaging that enhances rather than fragments their existing workflows.`,
  sources: [
    { label: 'Google Chat website', url: 'https://workspace.google.com/products/chat/' },
  ],
}
