import type { ToolContent } from '~/types/toolContent'

export const ripplingContent: ToolContent = {
  overview: `Start with a role change instead of a new hire. A salesperson moves to operations and keeps their laptop. List the applications they should lose, the ones they should gain and when those changes take effect. Check who approves the exceptions.

## How Rippling works

Traditional companies run separate systems for HR (Workday, BambooHR), IT (Okta, Jamf), finance (Expensify, Brex), and payroll (ADP, Gusto) — each with its own employee data, integration layer, and administrative overhead. Rippling collapses these into one system where employee identity is the foundational record. When HR marks an employee as terminated, their laptop is automatically locked, app access revoked, payroll stopped, and corporate card disabled — all without manual intervention in each system.

Rippling maintains a global hardware inventory of laptops, monitors, and peripherals with automated provisioning: when an employee is hired, their laptop ships pre-configured with the software required for their role, MDM policies applied, and identity provider integration. When an employee leaves, the system automatically initiates retrieval, locks the device, and prepares it for the next hire.

Rippling access management system integrates with identity providers like Okta, Google Workspace, and Microsoft Entra to automatically grant and revoke application access based on employee attributes. A new sales hire automatically gets Salesforce, ZoomInfo, and Gong access on their first day. When they transfer to marketing, those apps are revoked and marketing tools are granted.

Corporate cards and expense management are native modules, providing every employee with a corporate card tied to their role and spending policies. Receipt capture is automatic via mobile app, and expenses flow directly to accounting. Policies are enforced at the point of transaction rather than during reimbursement review. Bill pay and accounts payable features extend the finance module beyond employee expenses to vendor management.

HR module provides core HRIS capabilities: employee records, onboarding workflows, time-off management, performance reviews, learning management, and engagement surveys. HR integrated with IT and Finance delivers compound value through unified policy enforcement that standalone HRIS cannot match.

## Global Payroll & EOR

Native payroll countries are fewer than Deel or Remote, but the integration with US payroll and other modules provides unified visibility that specialist EOR platforms cannot match. Policy-driven automation is the architectural philosophy underlying the entire platform. Companies define policies based on employee attributes — department, location, role, seniority — and Rippling enforces these policies across every module. When an employee transfers to engineering, these provisions apply automatically.

Dedicated implementation specialists guide data migration, policy configuration, and workflow setup. The implementation process is more involved than self-serve platforms but less bureaucratic than ADP or Workforce Now implementations. Mobile apps for iOS and Android cover employee self-service, expense receipt capture, approval workflows, and time-off requests.

Integrations cover essential business systems including major accounting platforms, identity providers, recruiting systems, and benefits carriers. The integration ecosystem is smaller than Deel's but focused on the tools tech-forward companies typically use.

Analytics and reporting span all modules with unified workforce analytics. Dashboards show headcount, attrition, spend by department, device inventory, and more in one view. Custom reports can combine data across modules — for example, analyzing training completion by department and correlating with retention rates. For data-driven People Ops teams, the unified analytics surface is a meaningful advantage.

The finance module, while integrated, is less mature than dedicated finance platforms like Brex or Ramp.`,
  sources: [
    { label: 'Rippling website', url: 'https://www.rippling.com' },
  ],
}
