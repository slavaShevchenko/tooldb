import type { ToolContent } from '~/types/toolContent'

export const cartflowsContent: ToolContent = {
  overview: `A shop can offer a matching accessory during checkout. Check how that extra item interacts with stock, coupons and delivery charges before publishing the offer.

Because the checkout runs within WordPress, repeat the payment and refund tests after changing the theme or payment plugin.

## How CartFlows works

CartFlows's specific position in that category is that it is native to WordPress. It is a plugin, not a separate platform, which means it works with the WooCommerce store, theme, page builder, payment gateway, plugins and hosting a merchant already has.

The funnel editor assembles steps into a flow. CartFlows provides templates for landing pages, checkouts, upsells, downsells and thank-you pages, and every template is fully editable. Bump offers can be targeted by product, cart value or customer tag, so different products can carry different bumps.

After a successful payment, the buyer is shown an additional offer, and accepting it charges the same payment token without re-entering details. The sequence can branch based on cart contents or customer behaviour. Split testing allows two versions of a funnel step to run against each other with traffic divided between them and conversion measured, which is how a funnel moves from a guess to an optimised asset.

Cart abandonment features recover revenue that would otherwise be lost: automated emails to buyers who left a checkout incomplete, with a link back to their cart. Dynamic offers can change what is presented based on the visitor.

## Funnel Builder

CartFlows is developed by Brainstorm Force, the company behind the Astra theme and a large portfolio of WordPress products, which gives it an established maintainer rather than a solo-developer continuity risk. Elementor Pro combined with WooCommerce covers landing pages and some checkout customisation for stores already using Elementor, but lacks dedicated one-click upsell mechanics. Cart Abandonment Recovery for WooCommerce handles the email recovery piece alone.

Because it is a WordPress plugin, the rest of the cost stack is what the merchant already pays: hosting, WooCommerce extensions, a payment processor and a page builder if not already licensed. Funnel performance depends on the page builder and theme in use, and a slow site or a heavy theme will undermine conversion regardless of funnel design.

For a WooCommerce merchant, the decision is mostly between CartFlows and Funnel Kit, and the tie-breaker is whether you value simplicity and builder flexibility or automation depth.`,
  sources: [
    { label: 'CartFlows website', url: 'https://cartflows.com' },
  ],
}
