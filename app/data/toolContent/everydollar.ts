import type { ToolContent } from '~/types/toolContent'

export const everyDollarContent: ToolContent = {
  overview: `An annual insurance payment can make one month look unusually expensive. Try recording the amount set aside during earlier months and the bill itself. The budget should make it clear which money is already committed.

People with irregular income should also try changing an expected payment date midway through a month.

## How EveryDollar works

At the start of each month a user enters expected income, then creates budget lines for rent or mortgage, groceries, fuel, insurance, debt payments, savings and discretionary categories, allocating amounts until nothing is left unassigned. If actual income differs, allocations are adjusted so the budget still balances. The theory is that money given a purpose in advance is harder to spend carelessly than money sitting undifferentiated in a checking account. EveryDollar presents this as a single screen with a running remainder figure, which makes the discipline easy to follow and easy to see breaking.

Budget management is straightforward once the month is set up. Line items can be created, duplicated from a prior month, funded, and monitored, and transactions are recorded against them with a remaining balance shown per category. The app supports both monthly budgets and longer-horizon tracking of goals. Recurring items such as subscriptions and insurance premiums can be scheduled so they appear automatically each month. Budgets are shared across devices, which is the mechanism that makes the app workable for couples, since both partners see the same numbers and the same remaining balances.

Manual entry has an argument in its favour, because entering a purchase by hand makes the spender conscious of it in a way that automatic import does not. Bank connections stream transactions from linked accounts into the budget automatically, removing the manual entry burden. Connections are read-only and use third-party aggregators including Mastercard's data connect service and Plaid, covering most major US banks and credit unions while leaving some smaller institutions and prepaid accounts unsupported.

PocketGuard computes a single safe-to-spend number instead of asking the user to allocate each dollar. EveryDollar sits closest to YNAB in method while being considerably simpler to learn, and it carries a strong content and coaching layer that the purely software-focused alternatives do not attempt.

Coverage is US-focused, with bank aggregation that does not extend meaningfully to other countries. The interface is functional rather than analytical, and reporting is lighter than in tools built around data exploration.

EveryDollar fits people who want a method handed to them. It does not fit investors who want portfolio and net worth tracking, users outside the United States, people who want automatic imports without paying, or anyone who disagrees with the debt snowball and the wider Baby Steps sequencing and would find the coaching content intrusive rather than helpful.

For someone already following Ramsey's guidance, it is the natural tool.`,
  sources: [
    { label: 'EveryDollar website', url: 'https://www.ramseysolutions.com/ramseyplus/everydollar' },
  ],
}
