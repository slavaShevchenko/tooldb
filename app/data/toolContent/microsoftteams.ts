import type { ToolContent } from '~/types/toolContent'

export const microsoftteamsContent: ToolContent = {
  overview: `A project spanning two companies may involve people with both personal and work Microsoft accounts. Test the invitation from the account a guest will actually use. A successful meeting does not guarantee that the guest can return to the files or conversation afterward.

## How Microsoft Teams works

Documents shared in Teams channels open for collaborative editing. Rather than using Slack for messaging, Zoom for meetings, and separate systems for calling and file sharing, Teams provides all capabilities in one application. Teams meetings support HD video, screen sharing, recording, live captions, breakout rooms, and large-scale events. Integration with Microsoft's AI capabilities provides meeting transcription, intelligent recaps, and live translation. The meeting quality and features compete directly with Zoom while adding Microsoft ecosystem benefits.

Microsoft Copilot provides AI-powered meeting summaries, action item extraction, real-time translation, chat summarization, and content generation within Teams. Channels provide dedicated spaces for projects, departments, or topics with threaded conversations, file sharing, and app integrations.

Office documents shared in Teams open for real-time collaborative editing with co-authoring, comments, and version history. Teams Phone adds PSTN connectivity, enabling users making and receiving external calls through Teams. Organizations replace traditional phone systems with cloud calling integrated into their collaboration platform.

Native apps for Windows, Mac, iOS, Android, and Linux deliver complete Teams experiences including notifications, offline access, and hardware integration. Users stay connected regardless of device or location. External collaboration through guest access and shared channels enables working with partners, clients, and vendors without requiring them to have Teams licenses.

Companies using Google Workspace, diverse tool stacks, or preferring platform independence may find Teams' Microsoft-centric approach limiting.`,
  sources: [
    { label: 'Microsoft Teams website', url: 'https://www.microsoft.com/en-us/microsoft-teams/group-chat-software' },
  ],
}
