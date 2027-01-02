import type { ToolContent } from '~/types/toolContent'

export const harvestContent: ToolContent = {
  overview: `An agency can bill one client by the hour and another at a fixed fee. Both projects benefit from tracking actual effort, but only one should turn every recorded hour into a charge.

Separate time spent correcting your own mistake from work requested by the client so the next estimate reflects the full cost.

## How Harvest works

Users start and stop a timer from the web app, a browser extension, desktop apps for Mac and Windows, or mobile apps for iOS and Android, or they enter hours manually into a weekly timesheet. Every entry is attached to a client, a project and a task, the three-level structure that makes reporting meaningful later. Time can be marked billable or non-billable, and rates can be set per project, per task, per person or as a default, so a senior consultant and a junior designer can be billed at different amounts on the same project without manual arithmetic.

Project budgets turn time data into early warning. A budget can be defined in hours or in fees, tracked at project or task level, and set to alert at a chosen percentage of consumption. Alerts go to project managers by email and appear in the interface, so overruns are visible while there is still time to change scope.

Projects can require approval before time is counted, team members can be restricted to assigned projects, and administrators control who sees rates, budgets and reports. Invoices are generated from unbilled time and expenses, with quantities and rates pulled straight from the entries, and can be edited before sending. Templates are customizable with a logo, colors, notes and payment terms. Invoices are sent by email or delivered through a hosted link, and can include a payment button so clients pay by credit card.

Users photograph a receipt on the mobile app or forward a receipt email to a Harvest address, and the expense is created with the image attached. Expenses marked billable flow onto the invoice alongside time, while internal costs feed profitability reporting instead.

## Time Tracking

Standard reports cover teams, projects, clients, tasks, invoices, expenses, budgets and capacity, filterable by date range, client, project, person and billable status. Reports export to CSV and PDF, and the data is available through a documented public REST API.

Integrations connect Harvest to the tools a service business already runs. Accounting sync exists for QuickBooks Online and Xero, which removes double entry for most small firms. Work management connections include Asana, Trello and Basecamp, and Slack allows a timer to be started from a channel. Harvest Forecast is a separate resource scheduling and capacity planning product from the same company, sold independently but sharing client and project data.

Project management is light, with no dependency chains or Gantt charts. Time tracking accuracy depends on people actually starting timers, and no software solves that culturally. Harvest fits agencies, consultancies, law and accounting practices, design studios and freelance specialists who bill hourly or per project, need client-level profitability, and want invoices to come straight out of timesheets.

For a service business whose margin depends on billing every hour worked, that focus is the reason Harvest has survived in a crowded market for two decades.`,
  sources: [
    { label: 'Harvest website', url: 'https://www.getharvest.com' },
  ],
}
