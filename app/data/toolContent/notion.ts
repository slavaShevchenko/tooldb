import type { ToolContent } from '~/types/toolContent'

export const notionContent: ToolContent = {
  overview: `An editorial calendar shows why a team might put its documents and its task list in Notion. Each article can have a page containing the brief, draft and review notes. Its author, status and publication date are properties of the same entry. A writer can open the draft from a list of assignments while an editor looks at the publishing calendar.

## One database, several views

Start with a table showing the whole schedule. Create a board grouped by status for the weekly meeting and a calendar based on publication date. Moving a story into review changes its status in the underlying record, so the editor can see the change without copying a row to another spreadsheet.

Decide what to do with work that has no date. A calendar can look comfortably empty while a dozen drafts are waiting for approval. Keep a separate view for those entries and give someone responsibility for clearing the queue.

## Sharing a brief with a contractor

A filtered view answers the question “What should I see first?” Access settings answer a different question about what someone may read or change. Before inviting a contractor, use a sample project to check which pages and linked records they can reach. Keep internal rate discussions apart from the shared brief.

## When a page is enough

For a handbook, a few linked pages with a clear owner and review date may be easier to maintain than a database. Add properties when you have a recurring question they can answer, such as which instructions have gone a year without review. If nobody uses a field to make a decision, every contributor has one more box to fill in for little benefit.`,
  sources: [
    { label: 'Database views, filters and groups', url: 'https://www.notion.com/help/views-filters-and-sorts' },
    { label: 'Notion website', url: 'https://www.notion.so' },
  ],
}
