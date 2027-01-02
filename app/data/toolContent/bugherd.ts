import type { ToolContent } from '~/types/toolContent'

export const bugherdContent: ToolContent = {
  overview: `Ask a client to flag a clipped button on a narrow screen. Open the report on a wide monitor and see whether the team can reproduce the layout. After the fix, give the client a direct way to check the same page again.

## How BugHerd works

Install a lightweight JavaScript snippet on any website — staging, development, or production — and invite reviewers to click directly on elements they want to flag. Each click creates a pin with comments, and BugHerd automatically captures browser, operating system, screen resolution, console errors, and network requests at the moment of feedback. Developers receive everything needed to reproduce and fix the issue without back-and-forth clarification requests.

Feedback flows into a kanban-style task board where issues move through customizable statuses — reported, in progress, ready for review, approved, deployed. Tasks can be assigned to team members, tagged with priorities, linked to specific project milestones, and filtered by severity or type.

## Client Review Workflow

BugHerd integrates natively with development tools including Jira, GitHub, GitLab, Linear, Asana, Trello, and Slack. Issues created in BugHerd sync bi-directionally with your project management system, so developers can work in their preferred environment while stakeholders continue providing feedback through the familiar web interface. When issues are resolved in the development tool, they update automatically in BugHerd, keeping everyone aligned without manual status updates.

Client stakeholders can review and provide feedback without creating BugHerd accounts, and feedback from multiple reviewers on the same page consolidates into a single view rather than fragmenting across email threads.`,
  sources: [
    { label: 'BugHerd website', url: 'https://bugherd.com' },
  ],
}
