import type { ToolContent } from '~/types/toolContent'

export const loomContent: ToolContent = {
  overview: `A developer reporting an intermittent bug can record the steps that lead to it and include a written one-line summary. Keep the environment and build number in the accompanying issue. A video shows the sequence well, but a teammate searching for a version number needs searchable text.

## How Loom works

Remote teams struggle with meeting overload (scheduling across time zones), email ambiguity (lengthy text lacking tone and visual context), and documentation gaps (written guides missing nuance). Loom's video messages provide visual context, tone, and personality while remaining async — recipients watch when convenient, pause to take notes, and rewatch complex sections.

Completed videos upload automatically and generate shareable links. Recipients click links to watch in browsers without accounts, downloads, or special software. Creators see who watched videos, for how long, and viewer reactions through emojis and comments. Teams identify which communications resonate and which need clarification.

## Video Library

Loom automatically generates titles summarizing video content, creates summaries highlighting key points, adds chapter markers for navigation, and produces transcripts enabling text search within videos. Teams accumulate video libraries serving as documentation, training resources, and institutional knowledge.

Viewers leave time-stamped comments at specific video moments, ask questions, and react with emojis. Loom integrates with Slack, Gmail, Notion, Asana, and other tools, enabling video creation and sharing within familiar applications.`,
  sources: [
    { label: 'Loom website', url: 'https://loom.com' },
  ],
}
