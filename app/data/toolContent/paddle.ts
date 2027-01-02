import type { ToolContent } from '~/types/toolContent'

export const paddleContent: ToolContent = {
  overview: `A software team choosing a merchant of record should map which company appears on the receipt, how buyers request refunds and what information reaches the product after a cancellation. A working payment button covers only the first step.

## How Paddle works

What separates it from most payment tools is the commercial structure underneath it. Paddle operates as a merchant of record, which means that when a customer buys a subscription or a licence, the legal seller on the transaction is Paddle rather than the software vendor. Paddle collects the money, keeps its fee, and remits the balance to the company on a regular payout schedule.

When you use a payment service provider such as Stripe, Square or PayPal, you remain the merchant. You hold the customer relationship, you are liable for chargebacks, and you are responsible for registering with tax authorities, calculating the right tax at checkout, filing returns, and remitting money in every jurisdiction where you have a taxable presence. When you use Paddle, those obligations transfer to Paddle itself. It registers for value added tax, goods and services tax and US sales tax where required, computes the correct amount per transaction, files the returns, and pays the authorities.

In the European Union, digital services sold to consumers are taxed where the buyer sits, and the One Stop Shop scheme still requires registration, quarterly filings and record keeping.

On billing, Paddle provides the full subscription engine rather than just a payment form. It handles recurring charges, trial conversions, prorated upgrades and downgrades, seat changes, add-ons, coupons, multi-year terms and mixed one-off plus recurring charges on a single invoice. Failed payments are retried on a schedule built around card network rules, with customer-facing update flows that recover revenue which would otherwise churn.

## Checkout and Billing

The checkout layer supports a hosted page, an embedded overlay and React or JavaScript components for teams that want tighter control of their own UI. You can pay by card, by regional payment methods and bank transfer schemes depending on their country, and by digital wallets. Prices can be localized so a customer in Germany sees euros inclusive of tax while a US customer sees dollars with tax added at checkout. Payment links let a company bill without building a page at all.

Around that sit revenue dashboards, subscription analytics, alerts, reporting exports, a sandbox, a documented REST API and webhooks for lifecycle events. The difference from a payment service provider is therefore structural rather than feature-by-feature. Stripe Tax will calculate tax and Stripe Billing will manage subscriptions, but your company still registers in each jurisdiction, files returns, carries chargeback liability, and pays separately for the tax engine. Paddle bundles all of that into one fee and takes on the legal exposure.

Paddle only handles software, digital products and services, so physical goods, professional services delivered offline and most marketplace models fall outside its scope. Onboarding involves an approval process with restricted categories and a review of what you sell, and not every applicant is accepted. Payouts run on a fixed schedule with a reserve held back to cover refunds and chargebacks, which affects cash flow compared with next-day settlement. Customers also transact with Paddle, so branding on receipts and ownership of payment data sit differently than they would with your own merchant account.`,
  sources: [
    { label: 'Paddle website', url: 'https://www.paddle.com' },
  ],
}
