import type { ToolContent } from '~/types/toolContent'

export const heightContent: ToolContent = {
  overview: `Height was a project management application. Airbyte’s connector documentation records that Height and its public API went offline on September 24, 2025. An old Height source configured in a data pipeline cannot resume syncing simply because someone reconnects the account. The application that supplied the data has gone away.

This creates a subtle problem for teams with historical reports. A chart drawn from a warehouse can continue loading every morning even when the last source record arrived months ago. The report looks current because the dashboard refreshed. The underlying work may have been happening in another application all along.

## Find the last trustworthy date

Open the sync history and identify the last successful run for each connection. Compare that date with the most recent task update in the destination. A connection that stopped working before Height closed may have an earlier cutoff than the date in the announcement. Record both dates where the reporting team can find them.

Next, list the places that refer to Height task IDs. A support ticket might link to an issue, a commit message might mention a task number and a weekly report might join work to a customer account. Keep those identifiers in a separate field or mapping file when importing a saved export. Replacing them everywhere with new numbers makes historical references difficult to follow.

If your organization retained a warehouse copy, inspect what it contains before promising a full reconstruction. A table of tasks can preserve titles, status and owners while leaving out comments, files or the order in which the status changed.

## Rebuilding the active queue

Start with unfinished work that people still recognize. Ask each owner to confirm the next action and whether the task has already been completed elsewhere. Importing every open item from a stale snapshot can create a second backlog of work the team finished long ago.

For reporting, decide which milestones in the new application correspond to the old ones. An issue marked complete after engineering review may still need customer acceptance. If that distinction changed during the move, annotate the break in the chart. The goal is to preserve a reliable account of past work while giving the team one current place to plan what happens next.`,
  sources: [
    { label: 'Height website', url: 'https://docs.airbyte.com/integrations/sources/height' },
  ],
}
