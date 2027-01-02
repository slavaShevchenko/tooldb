import type { ToolContent } from '~/types/toolContent'

export const fathomContent: ToolContent = {
  overview: `A customer call can mix an internal pricing discussion with a client-facing decision. Review what the external attendee would receive before enabling any automatic sharing. A short list of agreed actions may be more appropriate than a full recording.

## How Fathom works

Users connect their calendar, authorize Zoom, Google Meet, or Teams access, and Fathom's assistant begins joining scheduled meetings automatically. There is no complex configuration, no team setup requirements, and no onboarding process.

AI summaries are generated automatically for every recorded meeting, providing quick recaps of key discussion points, decisions made, and action items. The summaries are concise and actionable, designed to be reviewed in under a minute rather than requiring full transcript reading. The quality is consistent across meeting types and reliable enough to serve as the primary meeting record without manual note-taking.

You can create instant clips of specific meeting moments with one click, generating shareable video segments that capture key discussions, decisions, or action items. The main dashboard shows recent recordings with AI summaries, action items, and highlight clips. There are no complex analytics dashboards, conversation intelligence features, or team collaboration tools cluttering the interface. Fathom optimizes for individual productivity rather than team collaboration.

Meeting platform support covers the major three: Zoom, Google Meet, and Microsoft Teams. Fathom's assistant joins meetings as a participant and records audio for transcription. You can access Fathom through mobile browsers, but the experience is not optimized for touch and lacks the polish of native apps.

Output formats include transcription text, AI summaries, action item lists, and highlight clips. Meeting notes can be exported to various formats or shared via links. The output quality is sufficient for most individual use cases — personal meeting documentation, reference libraries, and shareable highlights.

The platform lacks the conversation analytics of Fireflies.ai, the real-time transcription polish of Otter.ai, and the sales intelligence of Gong.`,
  sources: [
    { label: 'Fathom website', url: 'https://fathom.video' },
  ],
}
