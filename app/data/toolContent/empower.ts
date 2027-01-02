import type { ToolContent } from '~/types/toolContent'

export const empowerContent: ToolContent = {
  overview: `A household with accounts at several providers can use a consolidated view to spot missing balances. The date of the last refresh matters when one account updates immediately and another takes several days.

Keep the dashboard distinct from any advisory service offered alongside it.

## How Empower works

The dashboard serves people who hold a meaningful amount of assets across several institutions and want a consolidated view without paying for software, and it also functions as the front door to the company's paid advisory business.

Linked balances update automatically, and the dashboard shows a total figure with a historical trend line, so changes in wealth are visible month to month rather than only when someone builds a spreadsheet. Holdings are broken down by asset class, sector, geography and individual position, including a view through company stock and concentrated positions that people often forget they hold.

A Savings Planner does the same for shorter goals. You can test scenarios such as buying a house, paying for college or retiring three years early, and see the effect on the projection. Budgeting and cash flow exist but are not the centre of gravity. The dashboard categorizes transactions, shows income against spending, and tracks category-level spending over time. It is adequate for spotting trends and unusual months, but it lacks the forward-looking, every-dollar-assigned discipline of zero-based budgeting apps.

Account connections rely on third-party aggregation, with read-only access so that no money can be moved through the dashboard. Coverage of US financial institutions is broad, and the product is US-only, since it is built around US account types, US tax-advantaged wrappers and US retirement rules. Non-US users will find most of the planning features inapplicable even where a bank link succeeds.

The dashboard collects detailed information about a user's assets, and the advisory business uses linked balances to identify prospective clients. Aggregator connections break and need periodic re-authentication, which is an industry-wide issue. The planning models depend on user-supplied assumptions about returns, spending and lifespan, so their outputs are only as good as the inputs.`,
  sources: [
    { label: 'Empower website', url: 'https://www.empower.com/personal-investors/financial-tools' },
  ],
}
