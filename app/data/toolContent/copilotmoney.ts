import type { ToolContent } from '~/types/toolContent'

export const copilotMoneyContent: ToolContent = {
  overview: `A deposit from a savings account can look like income, and a credit card payment can look like another purchase. Review how transfers appear before interpreting monthly spending totals.

A familiar merchant can also cover several categories. Split a sample grocery and household purchase to see how much manual upkeep is involved.

## How Copilot Money works

Availability is the first thing to understand about Copilot. For households where one partner uses Android, that is a hard constraint rather than a minor inconvenience, because the subscription is tied to a platform the second person cannot install.

Account connections are handled through third-party data aggregators. Copilot uses Plaid for the majority of institutions, and falls back to Mastercard Data Connect, MX and Akoya for banks that Plaid does not cover. Connections are read-only, meaning the app can see balances and transactions but cannot move money out of an account. Coverage is heavily weighted toward the United States, and users with accounts at non-US banks should assume they will be entering those balances manually if they can track them at all.

Budgeting in Copilot works at the category level rather than through an envelope or zero-based method. Transactions are categorized automatically as they arrive, and the app learns from corrections over time, so a merchant that is miscategorized once tends to be filed correctly afterwards. Users set monthly budgets per category, and the app reports how much of each budget remains alongside a rolling view of spending by category. There is also a mechanism for excluding individual transactions from budget calculations, which matters for reimbursements, transfers and one-off purchases that would otherwise distort the picture.

Copilot Money separates money coming in from money going out, identifies recurring transactions, and forecasts upcoming bills and income so you can see what a month is likely to look like before it finishes. Recurring transactions can be confirmed, edited or marked as irregular.

The Apple-first approach shows up in small details that add up. Widgets on the home screen and Lock Screen display balances and remaining budget without opening the app, the Watch app gives a glanceable summary, and the software respects system features like Face ID, dark mode and Shortcuts automation. Performance on Apple hardware is generally good, with large transaction lists scrolling smoothly.

Copilot does not sell user financial data and does not display advertising or push product referrals inside the app. No Android app excludes a large share of households. The subscription-only model means the app stops being useful the moment payment lapses, and there is no export-and-keep ownership option. Budgeting is category-based rather than zero-based, so people who want every dollar assigned a job before the month starts will find the model too loose.

For someone already paying for Apple hardware and services, the platform fit often decides the question in Copilot's favour.`,
  sources: [
    { label: 'Copilot Money website', url: 'https://www.copilot.money' },
  ],
}
