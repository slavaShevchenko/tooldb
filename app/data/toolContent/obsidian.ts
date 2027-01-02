import type { ToolContent } from '~/types/toolContent'

export const obsidianContent: ToolContent = {
  overview: `A researcher can write one note per interview and link each finding to its original context. The files are readable outside the app. A collaborator opening them in a plain text editor may still miss the navigation or extra views provided by a plugin.

## How Obsidian works

The optional paid add-ons (Sync for multi-device, Publish for web sharing, Commercial license) provide convenience features without restricting core functionality. When you create a link from Note A to Note B, Obsidian automatically shows a "backlink" in Note B revealing that Note A references it. The backlinks panel becomes a context tool showing every note that references the current topic.

The interactive graph displays every note as a node with lines representing links between them. You can filter, color-code, and navigate the graph to understand knowledge structure at a glance. Dense clusters reveal well-developed topics, isolated nodes indicate disconnected ideas, and the overall topology shows how your knowledge network evolves over time.

Plain-text Markdown has been a stable format for decades and will likely remain readable for decades more. Active forums, Discord servers, and GitHub repositories mean you can get help, share workflows, and request features directly from developers. Community-created plugins, themes, and templates provide solutions for nearly every workflow without requiring custom development.

Multiple users editing the same notes requires external sync solutions with potential conflict resolution issues. The platform's philosophy reflects deep respect for user autonomy. Rather than designing opinionated workflows that constrain how users think, Obsidian provides building blocks that users assemble into personalized systems.`,
  sources: [
    { label: 'Obsidian website', url: 'https://obsidian.md/help/data-storage' },
  ],
}
