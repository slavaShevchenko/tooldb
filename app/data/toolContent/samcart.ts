import type { ToolContent } from '~/types/toolContent'

export const samCartContent: ToolContent = {
  overview: `A creator can sell a workshop recording and offer the workbook during checkout. Treat each item as something a customer might later need to retrieve or return separately.

A larger order is useful only if buyers understand exactly what they added.

## How SamCart works

You pick a layout, drop in product details, price and imagery, and the page is live without front-end work. Templates cover single-product checkouts, two-step order forms, cart-style pages and pay-what-you-want style offers. Checkouts can be hosted on a SamCart URL, embedded into an existing page, or presented as a pop-up cart triggered from a button on your own site, which is how SamCart gets used on WordPress, Webflow and custom builds.

Bump and upsell acceptance rates are reported per offer, which makes it possible to tune price points against real data rather than guessing. Trials attach to subscriptions, coupons can be percentage or fixed with usage limits and expiry dates, and multiple payment options can sit on a single checkout so a buyer chooses between paying in full and paying over time. Cards, Apple Pay and Google Pay run through Stripe, with PayPal as an alternative processor, and additional gateway support has varied over time.

When a recurring charge fails, SamCart runs retry attempts and sends a sequence of emails with a secure card update link, so a customer whose card expired can restore the subscription without contacting support and without losing their access.

Course delivery is included rather than requiring a separate LMS. SamCart Courses provides sections and lessons, drip scheduling, content locking by product, and progress tracking, which is enough for a straightforward video or written curriculum. Digital products are delivered with download links, and physical products are supported with basic shipping rules, though inventory management is thin compared with a dedicated store platform. Landing page and sales page templates exist as well, so a simple funnel can be assembled entirely inside SamCart.

The affiliate centre handles partner sales without a third-party network. You recruit and approve affiliates, set commission rates globally or per product, define rules for recurring commissions, and track clicks, sales and payouts from a portal the affiliate logs into.

## Checkout Builder

Customers are listed with their purchase history and tags, and those records sync to connected email platforms and CRMs. Native integrations cover the major email marketing tools and a number of CRMs and webinar platforms, with Zapier filling the rest, so a purchase can trigger onboarding sequences, community invites or fulfilment steps in other systems.

SamCart differs from ThriveCart mainly in commercial model and polish. ThriveCart sells a one-time lifetime licence with a broadly comparable feature set, while SamCart charges monthly and invests more in interface design, onboarding, support and content marketing. SamCart differs from Shopify in that Shopify is a complete store with inventory, shipping, tax and a theme system, whereas SamCart is optimised for one-page offers and does not want to be your whole site. It differs from ClickFunnels and Kartra in that those bundle email marketing, page building and automation, while SamCart deliberately stays checkout-first and hands the customer to your existing email platform. It differs from Kajabi and Teachable in that those are course platforms with weaker checkout mechanics, and from Stripe Payment Links in that a raw payment link has no bumps, upsells, subscription recovery, courses or affiliate tracking.

The page builder is template-constrained, and designs tend to look similar across merchants. Inventory, shipping and tax logic for physical products are basic. Migrating away means rebuilding checkouts and re-pointing recurring subscriptions, which is disruptive enough to count as lock-in.

SamCart fits course creators, coaches, consultants, agencies, podcasters and digital product sellers whose revenue comes from a small number of well-optimised offers, subscription products where failed payment recovery is worth real money.`,
  sources: [
    { label: 'SamCart website', url: 'https://www.samcart.com' },
  ],
}
