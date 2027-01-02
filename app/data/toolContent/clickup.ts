import type { ToolContent } from '~/types/toolContent'

export const clickUpContent: ToolContent = {
  overview: `ClickUp is most useful when people who share a deadline need different ways to see the work. A developer might want a board of issues moving through review. An editor needs a dated list of remaining copy changes. A manager wants to know which release is in trouble. Those views are easier to maintain when everyone updates the same tasks instead of copying a weekly summary into a second planning tool.

## Give each task a clear finish

For a release, keep the brief alongside the tasks and let developers and editors look at the same work in different views. Agree on what “done” means before adding custom statuses. A draft can be done for its writer and still be waiting for approval.

Consider a product page that needs a new screenshot before the announcement can go out. Let the designer own the screenshot and the editor own publication. In ClickUp you can mark publication as waiting on the screenshot. The designer’s task then shows what it blocks. This is more useful than putting both names on a single task and hoping somebody notices that the image is late.

A dependency records the relationship. Whether the team gets a warning, changes the dates or waits for somebody to intervene depends on the configuration. Move a real deadline in a test project and inspect both tasks. An outside commitment such as a conference opening might be fixed even if the internal production schedule moves.

## When customization becomes a chore

ClickUp’s hierarchy gives teams several places to organize a project. Agree on where new work enters before creating a Space for every subject. A small studio might begin with one area for client delivery and a List for each active engagement. A separate set of statuses for every client makes it harder for the person covering an absence to understand the queue.

Custom fields are worth adding when someone will use them to make a decision. A field for launch market helps an editor find the pages that need translation. A second field repeating the name of the project rarely pays for the effort of keeping it current. Once a month, look at the fields nobody filters or reports on.

## Which teams get value from it?

A team that keeps a detailed brief, implementation tasks and release approvals in three unrelated systems has a good reason to try ClickUp. Ask one colleague to find the accepted brief, identify an unfinished prerequisite and record a change without leaving the project. Compare the result with how you work today.

If a shared list and an occasional comment already cover the work, the time spent designing a workspace can outweigh the benefit. The most revealing part of a trial is often the second project. Can a teammate set it up from the first without inheriting old assignees, obsolete dates and a dozen rules they cannot explain?`,
  sources: [
    { label: 'ClickUp website', url: 'https://clickup.com' },
    { label: 'ClickUp task dependencies', url: 'https://help.clickup.com/hc/en-us/articles/6309155073303-Intro-to-Dependency-Relationships' },
  ],
}
