import type { ToolContent } from '~/types/toolContent'

export const zenefitsContent: ToolContent = {
  overview: `Zenefits was built around employee records, benefits and routine HR administration. Following its acquisition, the name appears in TriNet materials and account links. Employees looking for a payslip and employers investigating a new HR service can arrive at the same old search result while needing very different destinations.

## Finding the right TriNet product

An employee who changed jobs may have records under more than one employer. Start with the company and date on the document you need. Check the original onboarding message or contact that employer’s HR team to establish which account contains it. A new workplace login may show only records from the current job.

An employer following an older Zenefits guide should identify the current TriNet service and login first. Platform access and a broader outsourced HR arrangement involve different responsibilities.

For an existing deployment, inventory payroll connections, benefit records and staff permissions before replacing any part of it.

## What an administrator should map

For an existing organization, trace a routine change such as an employee moving to a different office. The address, reporting manager, payroll information and benefits records may have different owners. Identify which update starts the process and who checks its completion in each system.

When comparing providers, ask for a demonstration of a correction after the original effective date. It should be possible to explain what the employee saw, what HR changed and what the payroll administrator still needs to do. That example also clarifies which tasks are included in the service contract.`,
  sources: [
    { label: 'Zenefits website', url: 'https://www.trinet.com/' },
  ],
}
