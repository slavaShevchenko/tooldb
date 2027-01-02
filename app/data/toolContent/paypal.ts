import type { ToolContent } from '~/types/toolContent'

export const paypalContent: ToolContent = {
  overview: `A shopper may approve a payment and then close the browser before returning to the store. A merchant needs a dependable way to identify that order and avoid asking the buyer to pay twice.

Available checkout methods depend on the merchant's market and the buyer's circumstances.

## How PayPal works

The consumer side matters to a business because it changes what happens at checkout. Pay Later and instalment options let customers split a purchase at PayPal's cost rather than the merchant's.

For merchants, the current core product is PayPal Complete Payments, a single platform that consolidates what used to be several separate integrations. It offers the familiar PayPal and Venmo buttons, a standard card checkout that redirects or opens a modal, and an advanced card option that lets you render your own card fields while PayPal keeps the card data off your servers. Alongside it sit invoicing with hosted payment pages, payment links and QR codes that need no website at all, a virtual terminal for card payments taken over the phone, subscription and recurring billing, and PayPal Zettle, the point-of-sale system with card readers for physical shops. Business accounts also get a debit card and, in some markets, a PayPal Balance that can hold and earn on funds.

Braintree is the developer-facing brand inside the same company and remains separate from the standard merchant experience. It processes cards directly alongside PayPal, Venmo, Apple Pay and Google Pay through one integration, offers a Drop-in UI that renders all of those methods with a single block of code, and supports recurring billing and marketplace-style payments. Braintree is what a platform chooses when it wants PayPal as one method among many rather than as the primary identity of its checkout.

The network supports receiving payments in a large number of currencies and settling in a smaller set of local currencies, which lets a freelancer or an online shop sell internationally without opening foreign bank accounts.

## Card Processing

Working Capital and Business Loan products advance money against future sales, repaid from a percentage of daily revenue, and savings products for business balances have been offered through partner banks in the United States.

Stripe offers more products, more payment methods and more consistent documentation, but it does not arrive with a consumer account base that customers already trust and already have funded. Square is built around hardware and vertical software for physical small businesses, an area where Zettle competes with less depth. PayPal's distinct position is that it is simultaneously a payment method and a processor, and the payment method part carries consumer trust that a gateway cannot manufacture.

The structure has several rates rather than one. Transactions funded from a customer's PayPal balance or a linked Venmo account carry one rate, online card transactions through PayPal Complete Payments carry a lower rate, advanced card integrations may carry a different rate again, and Zettle in-person transactions have their own published card-present rate. Each is a percentage plus a fixed per-transaction fee, and the fixed fee varies by currency. Chargebacks incur a fixed dispute fee, and international transactions add cross-border and conversion charges.

Appeals are slow, which for a business whose only processor is PayPal becomes an existential risk rather than an inconvenience. The fee schedule is complex and varies by region, checkout customization is more constrained than with an API-first provider, and the PayPal and Braintree dashboards and support channels remain distinct.`,
  sources: [
    { label: 'PayPal website', url: 'https://www.paypal.com/us/business/accept-payments/checkout' },
  ],
}
