import type { ToolContent } from '~/types/toolContent'

export const sendOwlContent: ToolContent = {
  overview: `A template seller may publish several revisions after launch. Decide whether past buyers receive every revision or only fixes to their original purchase, and state that policy before checkout.

## How SendOwl works

A seller creates a product in SendOwl, then places a buy button on their own site, embeds a product page or checkout in an iframe, pastes a link into an email or a social bio, or connects SendOwl to a Shopify, WordPress, Wix or Squarespace site as the delivery layer for digital goods.

Files of any type can be attached, with a limit on the number of downloads per purchase, an expiry window, and delivery by email or through a buyer-facing download page. Video and audio can be streamed through SendOwl's own player rather than offered as a download, with protection against direct file access. Software sellers can upload a list of license keys, have SendOwl generate them, or point at a licensing API to activate keys programmatically. Drip content releases items on a schedule after purchase, which is the mechanism most course and membership sellers use.

A seller defines a recurring product with a billing interval, attaches the files, drip schedule or external access it grants, and SendOwl manages renewals, failed payment retries and cancellations. Membership content can be hosted in SendOwl's own area, or the purchase can trigger access in a third-party community or course platform.

Payment options are broad for a tool of this size. Stripe and PayPal are the main processors, with cards, Apple Pay and Google Pay available through them. Checkout can be presented in the buyer's language and currency, and one-click upsells, order bumps, cross-sells and coupons can be attached to any product.

Tax handling is the feature that most often surprises people evaluating SendOwl against a plain Stripe integration. SendOwl can calculate and collect European Union and United Kingdom VAT on digital goods and pass it through the seller's own registration, or route it through a tax partner in some setups. The exact arrangement and the jurisdictions covered should be checked against current documentation, because VAT rules and SendOwl's implementation have both changed over the years. Sellers in the United States configure sales tax rates by state.

## Secure File Delivery

Marketing and operations tooling is thin but adequate. SendOwl maintains a customer list with purchase history, exports to CSV, and connects to Mailchimp, ConvertKit, Drip, AWeber and other email services so buyers land on a list automatically. An affiliate program can be run inside SendOwl, with tracking links and commissions reported per sale. Google Analytics and Meta Pixel can be attached for conversion measurement, and reporting covers sales by product, day, country and affiliate, with refunds and chargebacks tracked.

The difference from Gumroad and Payhip is that SendOwl is infrastructure rather than a destination. There is no marketplace, no discovery surface and no built-in audience, so every buyer has to arrive through the seller's own channels. The difference from Shopify is that SendOwl does not want to be the store. Shopify can sell digital products with an app, but it is a full site platform with a monthly cost, a payment ecosystem and a level of complexity a solo author does not need.

There is no website builder, no blog, no page editor and no theme system. Analytics are basic compared with a full commerce platform, and there is no built-in email marketing beyond integrations. Physical product support exists as shipping address collection and simple order handling, but SendOwl is not built for inventory-heavy retail.

SendOwl fits a creator or small business that already has a website and an audience and wants a dependable delivery and billing layer at a predictable monthly cost. It fits authors, musicians, sample pack producers, photographers, course creators, plugin developers and anyone selling license keys. It fits sellers whose volume makes a percentage fee painful. It does not fit someone starting from zero with no site and no audience, a business selling primarily physical goods, a brand that wants a fully designed storefront, or a team needing multi-user permissions, procurement workflows and advanced reporting.

Shopify covers digital delivery through apps but is a larger commitment. Lemon Squeezy targets software sellers with usage-based billing and merchant-of-record tax handling.`,
  sources: [
    { label: 'SendOwl website', url: 'https://www.sendowl.com' },
  ],
}
