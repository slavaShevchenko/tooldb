import type { ToolContent } from '~/types/toolContent'

export const smartsuiteContent: ToolContent = {
  overview: `Take one control used in two internal reviews. Assign an owner and attach sample evidence, then replace the document. Check whether both reviews point to the current evidence and whether an auditor can still understand the previous decision.

## How SmartSuite works

SmartSuite's workflow automation engine enables complex multi-step processes without code. Triggers fire on record creation, field changes, or schedules, and actions can update records, send notifications, create tasks, run calculations, or integrate with external systems.

Custom forms with conditional logic, file uploads, e-signatures, and approval workflows feed data directly into Solutions. External stakeholders — clients, vendors, applicants — can submit information through branded forms without SmartSuite accounts, while internal teams manage that information with full platform capabilities.

Bi-directional sync keeps data consistent across systems, and webhooks enable custom integrations for specialized requirements. The API provides programmatic access for teams building custom experiences.

## What happens when an exception expires?

An operations team agrees to let a supplier deliver one document late. Record the exception, the person who approved it and the new due date against the supplier. The next reviewer needs to distinguish a temporary decision from a permanent change in policy.

Give the buyer a list of pending renewals and the operations lead a list of overdue evidence. Both should lead back to the same decision.`,
  sources: [
    { label: 'SmartSuite website', url: 'https://smartsuite.com' },
  ],
}
