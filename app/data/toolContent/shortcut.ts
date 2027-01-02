import type { ToolContent } from '~/types/toolContent'

export const shortcutContent: ToolContent = {
  overview: `A release might need an API change, a frontend update and documentation. Track those as separate pieces of work under one goal so a completed backend task cannot be mistaken for a finished release.

## How Shortcut works

Shortcut bridges the gap between developer tools (GitHub, GitLab) and project planning, providing visibility from code commits to product delivery without forcing developers into generic project management systems. Shortcut understands software development realities — work happens in user stories rather than generic tasks, progress connects to code commits and pull requests, planning happens in sprints and iterations, and success measures include velocity and burndown rather than just task completion.

Shortcut organizes work as user stories (features, bugs, chores) grouped into epics (large initiatives) and milestones (releases). Deep GitHub and GitLab integration connects code to planning. Shortcut links stories to pull requests, commits, and branches, providing visibility from high-level planning to actual code changes. When developers mention story IDs in commits or PRs, Shortcut automatically updates story status and links code changes.

Shortcut provides sprint planning with story point estimation, sprint tracking with burndown charts, and velocity measurement across sprints. Work flows through iterations representing time periods without strict sprint commitments, accommodating diverse agile approaches. Shortcut's workflows are fully customizable — teams define states matching their actual development process (Ready, In Development, In Review, QA, Done) rather than forcing work into predefined stages.

## Stories & Epics

Shortcut's roadmap view shows epics and milestones across time, providing product managers and stakeholders visibility into feature delivery timing and product evolution. Shortcut generates reports on velocity trends, cycle time, throughput, and other development metrics helping teams understand performance patterns and improve predictability.

The development focus means Shortcut provides less value for non-development teams or organizations managing diverse project types beyond software development. The opinionated approach may not suit all development methodologies. Shortcut implements specific agile and story-based approaches that might not match teams using very different methodologies or requiring customized workflows beyond Shortcut's customization capabilities.

For software development teams wanting project management that bridges planning and code without forcing adaptation of generic tools, Shortcut provides the platform built from ground up for how development teams actually work.`,
  sources: [
    { label: 'Shortcut website', url: 'https://shortcut.com' },
  ],
}
