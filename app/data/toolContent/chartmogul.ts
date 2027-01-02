import type { ToolContent } from '~/types/toolContent'

export const chartmogulContent: ToolContent = {
  overview: `A business can finish the month with flat recurring revenue while losing several long-standing customers. Separate the gains from new accounts and upgrades from the losses on older contracts. Then check whether annual renewals or a one-off plan change explain the apparent pattern.

## How ChartMogul works

ChartMogul connects directly to payment systems and subscription billing platforms, automatically calculating accurate metrics without manual data manipulation. Subscription revenue involves complex dynamics — upgrades, downgrades, proration, refunds, trials, discounts, and multi-currency transactions — that make accurate MRR calculation surprisingly difficult. Many companies attempt tracking these metrics in spreadsheets, leading to errors, inconsistencies, and delayed insights. ChartMogul automates these calculations using standardized methodologies that handle edge cases properly.

Multi-source integration unifies revenue data across billing systems. Companies often use multiple payment processors — Stripe for credit cards, PayPal for certain markets, Braintree for specific products, custom billing for enterprise customers. ChartMogul connects all these sources, deduplicating customers and consolidating revenue into a single source of truth.

ChartMogul calculates MRR, ARR, and their components (new, expansion, contraction, churn, reactivation) automatically. ChartMogul tracks customer churn (percentage of customers lost), revenue churn (percentage of revenue lost), and net revenue retention (including expansion revenue). ChartMogul's revenue recognition engine handles these requirements automatically, providing finance teams with accurate revenue figures for accounting and reporting.

## Churn Analysis

Teams quickly see MRR trends, churn rates, growth efficiency metrics, and customer health indicators. The interface serves both executives needing high-level visibility and operators requiring detailed analysis. ChartMogul integrates with Stripe, Braintree, PayPal, Recurly, Chargebee, Zuora, and custom billing systems through API or CSV import.

ChartMogul specializes in subscription metrics — it doesn't provide product analytics, marketing attribution, or user behavior tracking. Teams must understand MRR components, churn types, cohort analysis, and revenue recognition principles to use ChartMogul effectively. As subscription business models continue expanding across industries, ChartMogul's specialized approach to subscription analytics becomes essential infrastructure for companies building recurring revenue businesses.`,
  sources: [
    { label: 'ChartMogul website', url: 'https://chartmogul.com' },
  ],
}
