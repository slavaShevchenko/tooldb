import type { ToolContent } from '~/types/toolContent'

export const clockifyContent: ToolContent = {
  overview: `An agency can separate client requests from internal meetings and support work. Keep the list of categories short enough that two colleagues would classify the same activity in the same way.

A weekly total is easier to interpret when people record the project as well as the activity.

## How Clockify works

Timers run in a web app, in native desktop applications for macOS, Windows and Linux, in mobile apps for iOS and Android, and in browser extensions for Chrome, Firefox and Edge, which detect the site you are on and let you start a timer associated with it.

Around that core sits the structure that makes the data useful. Projects can be billable or not, can have hourly rates set at workspace, project, task or user level, and can have budgets in hours or in currency against which actual time is compared. Tasks break projects down and can be assigned. Rounding rules normalise recorded time to increments for billing. Required fields can be enforced so that a timesheet cannot be submitted without a project or a note.

Reporting is the other half of the value. For an agency billing clients by the hour, the detailed report with billable hours and rates is the source document for an invoice, and the ability to hand a client a read-only link is a genuine administrative saving.

Paid features add the operational layer that larger teams need. Scheduling places assignments on a calendar showing who is working on what and when, with capacity visibility so a manager can see who is over- or under-booked. Time off tracks leave requests, balances by policy and approvals, which connects time tracking to absence management. Time locking prevents editing of past entries after a cut-off, which matters once hours have been invoiced. Kiosk mode lets hourly or shift workers clock in from a shared device, which serves restaurants, retail, warehouses and clinics where staff do not have individual computers. Single sign-on, custom fields, historical rates, force timers, hiding of pages and projects, and audit controls serve larger and regulated organisations.

## Timer and Timesheet

Integrations connect tracking to the tools where work is actually organised. Native integrations and extensions cover project management systems, issue trackers, documents, communication tools and design software, so a timer can be started from inside a ticket rather than by switching applications. A REST API supports custom integrations and data extraction, which is how a company pulls time data into its own reporting or accounting systems.

Harvest combines time tracking with invoicing and project budgeting and is aimed at agencies that want billing in the same tool, at a per-seat price. Hubstaff adds screenshots, activity levels and monitoring, positioning itself for remote team oversight rather than pure time capture, and it carries the surveillance connotations that come with that. RescueTime and Rize focus on personal productivity analytics rather than client billing. For payroll-adjacent time capture, QuickBooks Time (formerly TSheets) integrates with accounting.

The critical modelling point is that you often do not need to pay for every person tracking time; you need to pay for the people who need the paid features. Reporting is but the layout and visualisation are basic compared with dedicated business intelligence tools. There is no automatic passive tracking, so data quality depends on discipline; if people forget to start timers, the numbers are wrong, and no tool can fix that.

Clockify fits agencies and consultancies billing clients by the hour, freelancers tracking billable time, startups that want visibility of where engineering and design time goes without paying per seat, hourly-workforce businesses using kiosk clock-in, distributed teams tracking across time zones, and any organisation that needs timesheet approval and locking for finance. It does not fit companies needing passive automatic tracking, organisations with complex shift scheduling and labour forecasting, teams wanting project management and time tracking in one product, or anyone for whom the tracking interface's polish is the deciding factor.`,
  sources: [
    { label: 'Clockify website', url: 'https://clockify.me' },
  ],
}
