import type { ToolContent } from '~/types/toolContent'

export const teamganttContent: ToolContent = {
  overview: `For an event, begin with the fixed opening date and work backward through setup and supplier deliveries. A chart shows the sequence but somebody still has to confirm each outside commitment.

## How TeamGantt works

TeamGantt's interface reflects careful design attention with clean aesthetics, thoughtful spacing, and smooth interactions that make Gantt chart creation enjoyable rather than tedious. Creating and adjusting project timelines happens through natural drag-and-drop interactions — drag tasks to schedule them, resize to adjust duration, drag dependencies to connect tasks.

TeamGantt's Gantt charts show project schedules visually with task bars, dependencies, milestones, and progress indicators creating immediate understanding of project flow, timing, and relationships. TeamGantt links tasks with dependencies showing how work flows and how delays cascade through projects. When tasks slip, dependent tasks shift automatically maintaining realistic schedules.

## Gantt Charts

TeamGantt assigns team members to tasks and visualizes workload distribution, showing when team members are overallocated or underutilized. List view shows task details for team members. TeamGantt provides templates for software development, marketing campaigns, construction projects, and other common project types. Templates provide starting structures that teams customize rather than building from scratch.

TeamGantt exports to PDF and other formats for sharing with stakeholders without TeamGantt access. The Gantt chart focus may not suit all project management approaches.`,
  sources: [
    { label: 'TeamGantt website', url: 'https://teamgantt.com' },
  ],
}
