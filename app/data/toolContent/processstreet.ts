import type { ToolContent } from '~/types/toolContent'

export const processStreetContent: ToolContent = {
  overview: `Choose a procedure with an exception, such as onboarding a supplier missing one required document. A useful workflow shows what can proceed and what needs approval. Update the procedure while one case remains open to see how revisions are handled.

## How Process Street works

Role-based visibility controls which sections each user sees and edits, preventing confusion and enforcing separation of duties. Approvals and sign-offs enable multi-stage review chains with e-signatures, timestamps, and complete audit trails. When a process requires manager approval, legal review, or customer sign-off, Process Street routes automatically and blocks progression until authorization is granted. Every action is recorded with who, when, and what changed — providing the documentation auditors require without additional effort from teams.

Workflow triggers can create Salesforce records, send Slack notifications, update Google Sheets, or initiate actions in any connected system. Teams can start with templates and customize to their specific requirements rather than building from scratch.

Real-time dashboards surface processes at risk of missing deadlines before they escalate. For operations leaders managing distributed execution, this visibility replaces guesswork with actionable data.`,
  sources: [
    { label: 'Process Street website', url: 'https://www.process.st' },
  ],
}
