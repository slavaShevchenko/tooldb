import type { ToolContent } from '~/types/toolContent'

export const chargebeeContent: ToolContent = {
  overview: `A customer adds seats halfway through a billing cycle and then switches to annual billing. Decide which amounts should appear immediately and which should wait for renewal before configuring the plan.

A preview that a support agent can explain is valuable when customers query a partial charge.

## How Chargebee works

Hosted checkout and a self-service customer portal remove the need to build payment collection and account management interfaces. The checkout page can be embedded in a site or opened as a redirect, supports card, direct debit, wallet and local payment methods, and is maintained by Chargebee so that changes in card network rules do not require a release from the customer's engineering team.

Chargebee connects to a large number of gateways and processors, including Stripe, Adyen, Braintree, Checkout.com, Authorize.net, PayPal and GoCardless, and supports many currencies. A company can route different regions or business units to different gateways from one configuration and can switch gateway without rebuilding billing logic. Because Chargebee sits above the processor rather than replacing it, payment fees continue to be paid to the underlying gateway.

Dunning and receivable recovery address involuntary churn, which is typically a larger revenue leak than voluntary cancellation. When a payment fails, Chargebee retries on a configurable schedule, sends email notifications at each stage, offers a page where the customer can update the card, and moves the subscription to a past-due, suspended or cancelled state according to rules. Smart dunning adapts retry timing to the decline reason, and card account updater services refresh reissued card numbers.

Chargebee connects to Avalara, Vertex, TaxJar and Stripe Tax, calculates the correct tax per jurisdiction and records it on the invoice, and it supports the invoice numbering and disclosure requirements that differ between the United States, the European Union, the United Kingdom, India and Australia.

For a company preparing for fundraising or an audit, a defensible recognition trail that reconciles to the general ledger is often the decisive requirement. Chargebee publishes a REST API, webhooks for every lifecycle event, client libraries in several languages, and native connectors to Salesforce, HubSpot, NetSuite, QuickBooks, Xero and analytics warehouses, so a company can treat Chargebee as the system of record for entitlements.

Chargebee fits subscription businesses between roughly the first paying customer and mid-market scale, SaaS companies selling in multiple currencies and jurisdictions, B2B firms with quoted contracts and invoicing, and any company that needs defensible revenue recognition without an ERP implementation.`,
  sources: [
    { label: 'Chargebee website', url: 'https://www.chargebee.com' },
  ],
}
