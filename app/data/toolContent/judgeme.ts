import type { ToolContent } from '~/types/toolContent'

export const judgeMeContent: ToolContent = {
  overview: `A shop selling several sizes of the same product can use reviews to answer fit questions. A single rating has less value when the review leaves out which size the buyer ordered.

Before importing reviews, decide how to map retired products and renamed variants.

## How Judge.me works

After an order is fulfilled, Judge.me sends an automated email asking for a review, with timing rules so the message arrives after delivery rather than at purchase. Follow-up reminders can be sent to non-responders, and coupons can be attached as an incentive.

On-site presentation covers the full set of widgets a store needs. A review carousel surfaces content on the homepage or collection pages, an all-reviews page gives a searchable archive, and photo and video galleries collect user-generated imagery. A question and answer widget handles pre-purchase questions on product pages. Widgets inherit store theme styling on Shopify, and custom CSS is available where the design needs to go further.

## Review Widgets

Moderation and operations are handled through a dashboard queue. Reviews can be auto-published or held for approval, spam and duplicate detection filters obvious junk, and merchants can reply publicly to any review, which is itself a ranking and trust signal. Reviews can be grouped across product variants so that a single product page aggregates feedback for all its sizes and colours, and multi-store or multi-location setups are supported.

Annual billing is discounted, and there is an enterprise or Shopify Plus support arrangement for large merchants. Design depth is limited without custom CSS, and heavily branded stores may find the widget structure constraining. There is no user-generated content rights management, no influencer or social advertising tooling and no loyalty programme, all of which Yotpo and Okendo sell. Review authenticity depends on merchant moderation, where supplier reviews have been imported.`,
  sources: [
    { label: 'Judge.me website', url: 'https://judge.me/' },
  ],
}
