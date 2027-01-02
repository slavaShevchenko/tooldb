import type { ToolContent } from '~/types/toolContent'

export const meistertaskContent: ToolContent = {
  overview: `A maintenance team can keep the standard repair instructions separate from the discussion of one incident. Update the instructions when the incident reveals a new step or the next shift may never see it.

## How MeisterTask works

MeisterTask's boards with customizable columns representing workflow stages enable teams seeing work status at glance. Tasks move through stages via drag-and-drop, providing progress tracking that abstract task lists cannot match. MeisterTask's automation rules trigger actions based on task changes — automatically assign tasks when moved to specific columns, notify team members when tasks complete, create subtasks based on templates, or update due dates when tasks move stages.

Notifications flow to Slack, development tasks sync with GitHub, and support tickets create MeisterTask tasks automatically. Teams add custom fields capturing information specific to their work — priority levels, client names, project codes, or budget tracking.

Tags provide cross-cutting categorization independent of board structure, while filters show specific task subsets based on assignee, due date, tags, or custom fields. Task assignments, comments, file attachments, and @mentions enable team communication within task context rather than scattered across email and chat.

Built-in time tracking enables recording time spent on tasks, providing data for project estimation, client billing, and productivity analysis.`,
  sources: [
    { label: 'MeisterTask website', url: 'https://meistertask.com' },
  ],
}
