import type { ToolContent } from '~/types/toolContent'

export const pocketGuardContent: ToolContent = {
  overview: `A monthly subscription and a quarterly bill can look very different in a weekly spending view. Enter both and inspect the period just before the larger bill falls due.

An estimate of available spending is only as current as the transactions and commitments behind it.

## How PocketGuard works

PocketGuard takes projected income for the month, subtracts bills that are still due, subtracts money already allocated to savings goals, subtracts expected necessities based on the user's own spending patterns, and reports what is left. The number updates as transactions arrive, so it falls after each purchase.

Account connections use third-party aggregators and are read-only, so the app can retrieve data but cannot move money. Bank and card coverage extends to the United States, Canada and the United Kingdom. Outside those three countries there are no direct connections, although the web version still supports manual accounts and manual transaction entry, so a user elsewhere can operate PocketGuard as a hand-maintained budget.

Bills are listed with due dates and amounts, and upcoming charges are folded into the safe-to-spend figure rather than sitting in a separate screen the user has to remember to check. Category budgets can be set for people who want more granularity than the single number offers. Insights break spending down by category and merchant and show trends over time. Savings goals accumulate allocations month by month and reduce the disposable figure accordingly, which is the mechanism that turns PocketGuard from an expense tracker into a saving tool.

Aggregator connections break periodically and need re-authentication, which is an industry-wide condition rather than a PocketGuard defect. PocketGuard fits people who want a simple, automatic answer about daily spending headroom, who have bank accounts in the US, Canada or the UK, and who would rather buy software outright than subscribe indefinitely.`,
  sources: [
    { label: 'PocketGuard website', url: 'https://pocketguard.com' },
  ],
}
