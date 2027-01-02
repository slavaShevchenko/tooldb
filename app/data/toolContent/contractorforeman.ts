import type { ToolContent } from '~/types/toolContent'

export const contractorForemanContent: ToolContent = {
  overview: `A client changes the tile halfway through a renovation. Follow the extra material cost from a field note to an approved change and the final invoice. The original estimate should remain available when the customer asks why the total changed.

## How Contractor Foreman works

Mobile applications for iOS and Android give field crews full access to project information, daily log entry, time clock functions, and document viewing. Superintendents capture daily reports with photos directly from job sites rather than reconstructing events later from memory. Project managers see real-time field updates without phone calls or site visits for status checks.

Project scheduling uses drag-and-drop Gantt charts with task dependencies, critical path highlighting, and resource allocation. When one task slips, dependent tasks shift automatically and affected stakeholders receive notifications. For contractors managing multiple concurrent projects, portfolio-level views show resource conflicts and capacity constraints across the entire business.

## Budget & Cost Tracking

Budget tracking compares estimated costs against actual spending in real-time as purchase orders, invoices, and time entries accumulate. Change orders modify budgets with full audit trails showing who approved changes and why. Subcontractor management tracks commitments, progress, and payments separately from internal costs. For contractors operating on thin margins where cost overruns determine profitability, this visibility prevents unpleasant surprises at project completion.

Integrations connect Contractor Foreman with QuickBooks, Sage accounting, Procore, and other construction-specific platforms. Financial data flows to accounting systems without manual export-import cycles. Project information syncs with owner-facing platforms like Procore when required by contract specifications. For contractors working within larger construction ecosystems, these connections prevent data silos while maintaining Contractor Foreman as the operational hub.`,
  sources: [
    { label: 'Contractor Foreman website', url: 'https://contractorforeman.com' },
  ],
}
