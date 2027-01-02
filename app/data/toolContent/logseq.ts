import type { ToolContent } from '~/types/toolContent'

export const logseqContent: ToolContent = {
  overview: `A researcher can write observations in a daily journal and refer to selected passages from a project page. Editing the original block keeps the wording in one place.

An isolated quote may lose the qualification in its parent block. Include enough context to tell an observation from a conclusion.

## How Logseq works

Because the format is plain text, editing the same file simultaneously from two devices can produce conflicts that a proprietary sync service would resolve silently.

The outliner model shapes how thinking happens in the tool. Blocks can be collapsed and expanded, dragged to reorganise, and, crucially, referenced. A block reference pulls the content of a block into another location, so the same idea can appear in a project page, a daily note and a summary without being duplicated. A block embed does the same for larger chunks.

Mentioning a page inside double brackets creates a link, and the target page automatically lists every place that linked to it, including unlinked mentions of the same text.

Simple queries filter blocks by page, tag, property or date, and advanced queries use a datalog-style syntax for more precise conditions, which can pull together, for example, every unfinished task on pages tagged with a project, ordered by due date. Task management is built in through todo markers, due dates, scheduling and recurrence, so Logseq can function as a lightweight task system alongside its notes.

## Outliner and Blocks

PDF annotation is included: you can open a PDF inside Logseq, highlight passages and link each highlight to a block, so reading notes stay attached to their source. Flashcards use spaced repetition for blocks marked for review. A plugin ecosystem adds themes, integrations, visualisations and workflow extensions, and the application is available on macOS, Windows, Linux, iOS and Android, with a browser-based version for evaluation.

Notion is the mainstream choice, a hosted workspace combining documents, databases, tasks and wikis, with excellent collaboration and sharing and total vendor dependency. Anytype, Tana, Reflect, Mem and Capacities occupy adjacent positions with varying degrees of structure, AI and hosting model. Athens Research was an open-source Roam alternative that ceased active development.

Optional paid services cover Logseq's own synchronisation between devices and related hosted features. Users who sync through their own Git repository, iCloud or Syncthing pay nothing at all. The block-centric model is but unfamiliar, and people who think in long-form prose pages rather than nested bullets may fight it. Collaboration is weak: this is a personal tool, not a team wiki, and sharing means publishing static output.`,
  sources: [
    { label: 'Logseq website', url: 'https://docs.logseq.com/' },
  ],
}
