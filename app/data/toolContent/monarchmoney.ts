import type { ToolContent } from '~/types/toolContent'

export const monarchMoneyContent: ToolContent = {
  overview: `Two people can use the same grocery budget while paying from different cards. A shared review is easier when both agree on how to label reimbursements and transfers.

Try a month that includes a refund and a shared purchase paid back in installments. These often expose confusing double counts.

## How Monarch Money works

Users create categories, group them into higher-level buckets such as fixed costs, groceries and discretionary spending, and set monthly or rolling targets at either level. Transactions are categorized automatically as they import, with a rules engine that lets people define merchant and keyword conditions so recurring miscategorizations stop happening. Bulk editing is supported, which matters after a week of imported transactions arrives misfiled.

Income and spending are separated and charted over weeks, months and years, with comparisons against previous periods and against budget targets. Recurring transactions are detected and surfaced as a list, including irregular ones, and subscriptions appear with renewal dates and total annual cost.

Net worth tracking rolls every linked and manual account into a single figure with historical trend data. Manual accounts cover property, vehicles, private equity, cryptocurrency held off-exchange and debts that no aggregator can see, which is what makes the total trustworthy rather than approximate. It is not as analytically deep as a dedicated portfolio tool, but it answers the questions most households actually ask about allocation and drift.

One subscription covers multiple people in the same household, each with their own login and their own view, rather than forcing a shared password or charging per person. Partners can each categorize transactions and adjust budgets against the same underlying data.

## Budgets and Cash Flow

The interface is customizable through a dashboard built from widgets, so a user who cares about net worth and another who cares about remaining grocery budget can each arrange the same product around their own priorities. Reports can be filtered by account, category, tag and date range and exported. Tags are a separate dimension from categories and support analysis that categories alone cannot express, such as tracking every expense associated with a specific trip, home renovation or client.

Monarch does not display advertising, does not sell user financial data, and does not earn referral revenue from recommending credit cards or loans inside the app. Budgeting is cash-flow oriented rather than envelope-based, which will not satisfy people who want the YNAB method specifically. The subscription-only model means the tool stops working when payment lapses, although transaction data can be exported as CSV. Bank connections still break periodically and require re-authentication, an issue shared with every app that relies on aggregators.

Monarch fits households that want one paid product covering budgeting, net worth and investments across iPhone, Android and the web, and especially couples who need separate logins on a shared financial picture. It fits former Mint users looking for the closest functional replacement.`,
  sources: [
    { label: 'Monarch Money website', url: 'https://www.monarchmoney.com' },
  ],
}
