import type { ToolContent } from '~/types/toolContent'

export const mondaycomContent: ToolContent = {
  overview: `The basic unit of work in monday.com is an item on a board. It might represent a customer order, a candidate, a campaign or a request for artwork. Columns give the item an owner, a date and other details. Groups organize related items, while subitems let you track smaller pieces of work. The setup looks a little like a spreadsheet until several people start using the same record to make decisions.

## Choosing what one row means

A production team could give each customer order a row and track artwork, approval and dispatch in separate columns. The awkward case is a split delivery. Try modeling that before agreeing on one row per order.

Suppose a customer orders 50 shirts for a conference and 20 more to be sent to a different office a week later. The artwork is shared, but the quantities, addresses and dates differ. If the row has only one dispatch status, the first shipment makes the order look finished. Two orders solve that problem but create two places to update the approved design.

One workable arrangement is a parent item for the order and separate subitems for each shipment. Give each shipment its own owner and date. Now open the view used by the packing team and check whether both shipments appear when expected. A structure that makes perfect sense to a manager can still leave a warehouse employee hunting through rows to find today’s work.

## Turning a status into a useful action

An automation can save somebody a trip through the board. When a client approves a proof, the next person in production might need a notification. Before adding the rule, agree on who is allowed to mark the proof approved and what happens if the customer changes their mind. A second approval might need a revised instruction rather than a second production job.

Start with a short list of statuses people can distinguish without a handbook. “Waiting on customer” and “Waiting on materials” point to different next actions. “In progress” and “Underway” are unlikely to justify two colors. Keep supporting details with the item so a new colleague can see why a date changed.

## Buying for a team

monday.com offers several products, including work management and CRM. A buyer evaluating the project board should confirm which product the demonstration uses. Compare the number of people changing records with those who only need to follow progress. Check the plan for guest access, automation usage and the views you intend to use.

A visual board suits recurring work with a recognizable path from intake to completion. When each project takes a different route, try running two unrelated projects side by side before building a company-wide dashboard. The most important question is whether a status means the same thing on both boards.`,
  sources: [
    { label: 'monday.com website', url: 'https://monday.com' },
    { label: 'Boards, items and subitems', url: 'https://support.monday.com/hc/en-us/articles/115005317249-The-basics-of-a-board' },
  ],
}
