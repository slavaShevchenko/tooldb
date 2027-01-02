import type { ToolContent } from '~/types/toolContent'

export const yotpoContent: ToolContent = {
  overview: `A retailer running a rewards program needs to distinguish an ordinary product review from feedback linked to an incentive. Explain the reward up front and make it independent of the star rating.

For repeat orders, decide how many requests a regular customer should receive.

## How Yotpo works

After fulfilment, Yotpo sends review requests by email or SMS, and buyers can submit a review without leaving their inbox, which removes the click-through step that kills response rates. Moderation tools, review imports from other apps or marketplaces, rich snippets and structured data, and on-site widgets round out the package.

Because loyalty sits on the same customer record as reviews and messaging, a brand can reward a customer for leaving a photo review, or target lapsed VIP members with a points-multiplier offer, without exporting data between tools. Point-of-sale support exists for retailers with physical stores, though the depth of in-store integration varies by POS system and should be verified for a specific stack.

Email marketing rounds out the messaging surface with a drag-and-drop editor, flows and segmentation. Its distinguishing feature is that segments can draw on review, loyalty and SMS data held elsewhere in the platform, so a campaign can target customers who left a review below three stars, or VIP members who have not spent points in ninety days.

On the analytics side, Yotpo aggregates review volume, sentiment, attribute mentions, conversion impact, loyalty redemption and messaging revenue into dashboards, and has added machine learning features that summarise what customers say across large review sets, surface emerging product issues, and generate copy suggestions for flows.

Yotpo has repackaged its modules several times, so the current bundle composition, volume thresholds and prices should be confirmed with their sales team or in the relevant app-store listing before budgeting. Migration in is straightforward because review imports exist, but migration out is painful once loyalty points, flows and historical review data live inside the platform.

Yotpo fits brands that want reviews, loyalty and messaging on one contract and one customer record, that have the order volume to justify an annual commitment, and that have someone on the team who can actually operate flows and loyalty rules.

For brands past a certain revenue threshold, that trade tends to favour Yotpo.`,
  sources: [
    { label: 'Yotpo website', url: 'https://www.yotpo.com' },
  ],
}
