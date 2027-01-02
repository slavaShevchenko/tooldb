import type { ToolContent } from '~/types/toolContent'

export const outsetaContent: ToolContent = {
  overview: `A paid community can use one account record to coordinate a trial, a first invoice and a welcome series. The harder case is a company paying for several members. Decide whether the billing contact should receive the same messages as a participant.

## How Outseta works

Because the payment data lives in Stripe, reconciliation against payouts is straightforward, and Outseta's own reporting summarises recurring revenue, churn, trials and conversion. The member area gives customers somewhere to land after they buy. Sending, opens and clicks feed back into the person record, so the CRM view and the marketing view are the same data.

Chat conversations can be converted into tickets, and ticket history sits on the same customer record as billing and email activity. A REST API and webhooks allow a product to create and update records, check entitlements and react to billing events.

The integration ecosystem is small, so anything outside Stripe, WordPress, Webflow and Zapier needs custom work. The landing page and form builder is functional but basic next to Unbounce or a dedicated funnel tool. Email design flexibility and template depth trail a specialist ESP, and high-volume senders will want to test deliverability on their own list shape. Reporting is serviceable rather than analytical, with limited cohort and custom report building. The interface has rough edges in places, documentation and community resources are thinner than for a decade-old vendor, and some modules are noticeably more mature than others. It is not designed for physical ecommerce, inventory, shipping or complex B2B sales pipelines.

## Email and Support

Outseta fits early-stage SaaS companies and small membership or course businesses that need billing, CRM, lifecycle email and support in one place, and that value a low fixed cost and short setup over a deep integration marketplace. It fits teams who want one customer record and would otherwise spend their first year gluing tools together.

HubSpot offers more CRM depth but no real subscription billing. If the requirement is a subscription product with content, customers and support tickets, Outseta covers it in one system, and the trade is that you accept narrower tools in each individual category.`,
  sources: [
    { label: 'Outseta website', url: 'https://www.outseta.com' },
  ],
}
