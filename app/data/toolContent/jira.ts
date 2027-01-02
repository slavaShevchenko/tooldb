import type { ToolContent } from '~/types/toolContent'

export const jiraContent: ToolContent = {
  overview: `A bug marked fixed may still need verification on a particular release. Model that distinction with one sample issue and ask a tester to reopen it. Each extra status should tell somebody what to do next. Otherwise the workflow adds effort to every ticket.

## How Jira works

Jira provides sprint planning with drag-and-drop backlog grooming, story point estimation, sprint goals, and commitment tracking. Scrum boards display work in progress with real-time updates as developers move issues through columns. Burndown charts, velocity charts, cumulative flow diagrams, and control charts provide the data engineering managers need to forecast delivery and identify bottlenecks. Kanban boards support continuous-flow workflows with WIP limits, cycle time metrics, and release tracking.

Native integration with Bitbucket, GitHub, and GitLab links Jira issues directly to code commits, pull requests, and branches — so developers can reference issues in commit messages and see development progress without leaving Jira. CI/CD integrations with Jenkins, CircleCI, GitHub Actions, and Bitbucket Pipelines surface build and deployment status on issues. Incident management integrations with PagerDuty, Opsgenie, and Statuspage connect production incidents back to the engineering workflow. For DevOps-driven organizations, this integration depth makes Jira the system of record for the entire software development lifecycle.

Natural language search lets users find issues using conversational queries rather than JQL syntax. Issue summarization generates concise overviews of long discussion threads. AI-assisted issue creation drafts descriptions and suggests fields based on user intent. Code suggestion integration surfaces relevant code context within issues.

## DevOps Integrations

Popular apps include Tempo for time tracking and planning, Structure for hierarchical issue organization, Zephyr and Xray for test management, BigPicture for advanced portfolio management, and Confluence for wiki-style documentation. Confluence, Atlassian's wiki and documentation platform, integrates tightly with Jira. Teams use Confluence for technical documentation, product requirements, meeting notes, and knowledge bases, with issues linked directly to the documents that reference them. The integration is smooth enough that most Jira teams also adopt Confluence, purchasing two products rather than one.

Shortcut (formerly Clubhouse) targets teams wanting agile without Jira's complexity. GitHub Projects has improved enough that many engineering teams now use it as their primary issue tracker rather than maintaining both GitHub and Jira.`,
  sources: [
    { label: 'Jira website', url: 'https://www.atlassian.com/software/jira' },
  ],
}
