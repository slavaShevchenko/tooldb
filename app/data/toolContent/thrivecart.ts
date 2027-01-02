import type { ToolContent } from '~/types/toolContent'

export const thriveCartContent: ToolContent = {
  overview: `A course priced in installments has two timelines, the payment schedule and the lesson schedule. Map the point at which a student receives access and what support will do if the second payment fails.

## How ThriveCart works

Checkout building covers hosted checkout pages and embeddable checkout forms. Templates include one-page and two-step layouts, plus cart pop-ups that can be triggered from a button on an existing website. Order bumps add a low-cost offer on the checkout page itself. For subscription products, the dunning system retries failed charges and emails customers a secure card update link, which recovers involuntary churn that would otherwise cancel itself silently.

Payment processing runs through Stripe and PayPal, with Authorize.net support for merchants who need it. Sales tax and VAT calculation is built in, including the European rules that require tax to be charged at the customer's location, and multi-currency selling works through the processor. ThriveCart Pay has also been introduced as an optional in-house processing route, allowing merchants to accept payments without connecting their own Stripe or PayPal account, with its own fee schedule that should be checked against current terms before relying on it.

ThriveCart Learn is the bundled learning management system. It provides course hosting with sections and lessons, drip scheduling, content locking, progress tracking and member login, which is enough for a video or written curriculum without buying a separate course platform. It is not as deep as a dedicated LMS when it comes to assessments, certificates and cohort features.

Affiliates register through a portal, are approved individually, and promote products using generated links. Commission rules can be flat or percentage based, set globally or overridden per product, and recurring commissions can continue for the life of a subscription. Joint venture contract terms can be attached to a product, and reporting covers clicks, sales, refunds and amounts owed.

Automation and integration coverage is broad for a tool this size. Native connections exist to the major email marketing platforms and CRMs, so buyers can be added to lists and tagged by product or offer. Webhooks fire on purchase, refund, subscription events and affiliate events, which is how teams connect custom systems, community platforms or fulfilment services. Cart abandonment follow-up runs through an external email tool rather than a native sequence, and sales notification pop-ups plus on-page urgency elements are included for conversion work.

## Cart and Checkout

It differs from ClickFunnels and Kartra in that those are funnel and marketing suites with email, page building and automation, whereas ThriveCart is a cart that expects you to bring the rest. It differs from Shopify in that Shopify is a full store with inventory, themes, shipping and tax for physical products, while ThriveCart is optimised for high-margin digital offers.

The counterweight is that feature development happens at the vendor's pace and that a lifetime licence depends on the company remaining in business. Physical product selling is supported but inventory, shipping rules and variant management are minimal. Checkout pages are hosted on ThriveCart infrastructure, so performance and uptime are out of your hands.

ThriveCart fits established digital product sellers, course creators, coaches, agencies and affiliate marketers who run recurring launches and subscriptions and want the checkout economics to stop scaling with their revenue. It fits anyone who already has an email platform and a page builder and simply needs the transaction layer.

A merchant-of-record option removes tax burden at the price of a permanent revenue share.`,
  sources: [
    { label: 'ThriveCart website', url: 'https://thrivecart.com' },
  ],
}
