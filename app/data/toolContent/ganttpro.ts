import type { ToolContent } from '~/types/toolContent'

export const ganttproContent: ToolContent = {
  overview: `For a shop opening, mark which work must wait for an inspection and which can proceed in parallel. Connecting every task to its neighbor makes a small delay look like a project-wide setback.

## How GanttPRO works

GanttPRO's drag-and-drop interface lets you create project timelines by dragging tasks to appropriate dates, adjusting durations by resizing bars, and establishing dependencies by connecting tasks. GanttPRO links tasks with dependencies — finish-to-start, start-to-start, finish-to-finish, and start-to-finish relationships — showing how delays cascade through projects. When one task slips, dependent tasks shift automatically, maintaining realistic schedules and revealing critical paths that determine project completion dates.

GanttPRO assigns team members to tasks and visualizes workload distribution across time. Project managers see when team members are overallocated or underutilized, enabling balanced resource distribution and realistic scheduling based on actual team capacity rather than wishful thinking.

## Gantt Charts

Project managers understand whether projects remain on track or require intervention. GanttPRO automatically identifies critical path tasks — those where delays directly impact project completion. Task completion percentages, actual start and finish dates, and progress indicators show project status at glance. Stakeholders understand project health without detailed analysis, while project managers identify issues requiring attention.

Gantt chart view shows detailed task timing for project managers. GanttPRO provides templates for software development, construction projects, marketing campaigns, event planning, and other common project types. Templates provide starting structures that teams customize rather than building from scratch.`,
  sources: [
    { label: 'GanttPRO website', url: 'https://ganttpro.com' },
  ],
}
