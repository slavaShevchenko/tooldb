import type { ToolContent } from '~/types/toolContent'

export const factorialContent: ToolContent = {
  overview: `A shift supervisor needs to know whether a team has coverage while HR needs a correct leave balance. Try a half-day absence that crosses a shift change and check both views.

Local rules and payroll connections vary by country, so use the edition your staff would actually use.

## How Factorial works

Every worker has one record holding personal details, contract type, start date, department, manager, location, salary information, documents and custom fields. Reporting lines drive approvals and permissions throughout the rest of the product, and an organization chart is generated from that data. Keeping a single source of truth is what makes the other modules usable, since absence balances, shifts and documents all read from the same records.

Time off and absence management is the module most customers adopt first. Employees request vacation, sick leave, parental leave or unpaid time from a web portal or mobile app, managers approve from a queue or by email, and balances update automatically against entitlement rules configured per contract type, country or seniority. Public holiday calendars are maintained per country and per office, and the system enforces rules such as minimum notice, carryover limits and approval chains.

Factorial provides clock-in and clock-out through the web app, the mobile app with geolocation options, kiosks or shared devices, plus timesheet entry for project-based work. Records are exportable in the format an inspector would request, and overtime is calculated against contracted hours.

Shift scheduling covers businesses with rotas, including hospitality, retail, healthcare, logistics and manufacturing. Conflict detection prevents double-booking and understaffing, and the resulting hours feed into time tracking and payroll preparation.

## Employee Records

Document management turns HR paperwork into a controlled process. Contracts, amendments, policies, pay slips and certificates are stored against the employee record, generated from templates with merge fields, distributed for review and signed electronically inside the platform. Expiry tracking flags documents that need renewal, which matters for certifications, work permits and probationary paperwork. Version control and access permissions keep the archive auditable.

A new hire triggers document requests, equipment provisioning, training assignments, account creation reminders and a welcome sequence, with progress visible to HR and the hiring manager. Offboarding runs the reverse, capturing exit documents, asset return, access revocation and an exit survey. Templates can differ by role, department or country.

Review cycles support self-assessment and manager assessment, peer feedback and goal tracking, and surveys measure engagement with results reported by team. Recruiting is included as an applicant tracking module with job postings, a career page, candidate pipelines, interview scheduling, evaluation forms and offer handling.

Payroll integration is handled in two ways depending on country. Factorial prepares payroll-ready exports with salaries, absences, overtime and bonus data formatted for local payroll bureaus and software, and it stores distributed pay slips. Reporting is adequate for operational HR but less flexible than a dedicated analytics product, and complex custom analysis often requires export. Payroll is integration or bureau-based in many countries rather than native, so accuracy depends on the external provider.`,
  sources: [
    { label: 'Factorial website', url: 'https://factorial.com/' },
  ],
}
