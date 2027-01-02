import type { ToolContent } from '~/types/toolContent'

export const lemonsqueezyContent: ToolContent = {
  overview: `Lemon Squeezy combined checkout, software delivery and subscriptions under a merchant-of-record arrangement. The company has announced a shutdown and directed sellers to Stripe Managed Payments. For a seller with customers already paying, the hard part is keeping past purchases and future renewals understandable after the move.

## What happens to an existing software sale?

Imagine a customer who bought a desktop license last year, upgraded yesterday and requests a receipt next month. The business needs to connect those events to one person even if the payment systems use different identifiers. A spreadsheet of email addresses alone will fall short when a buyer changes address or purchases several copies.

Existing sellers should identify active subscriptions, outstanding refunds, download links and any product access tied to past purchases. Keep a mapping between old order IDs and replacement records so support can still answer a buyer with an earlier receipt.

A new checkout can be ready before existing renewals are safe to move. Plan those two transitions separately.

## Separating new orders from renewals

New purchases are often the easiest route to test. Complete a purchase in a test environment, check the receipt and confirm that the customer gets the right product. Then follow a cancellation, a failed renewal and a refund through the same setup. Each one may require a different change to the customer’s access.

Keep a separate inventory of links in old emails, documentation and account pages. Someone reinstalling a purchase may still use the original download instructions years later. Give support staff a way to locate that order and explain how to recover access without asking the customer to buy it again.`,
  sources: [
    { label: 'Lemon Squeezy website', url: 'https://www.lemonsqueezy.com/' },
  ],
}
