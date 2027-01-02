import type { ToolContent } from '~/types/toolContent'

export const shopifyContent: ToolContent = {
  overview: `Take a product with three sizes and a limited edition color. Sell the last unit, issue a partial refund and exchange the item for another size. Follow the stock counts as well as the payment. This exposes where the store needs an extra app or a manual adjustment.

## How Shopify works

Shop Pay Installments also enable buy-now-pay-later financing without additional merchant integration. For stores where checkout conversion directly impacts revenue, Shopify Payments is nearly mandatory and a primary reason merchants stay on the platform despite the app-tax model.

Shopify POS extends the platform into physical retail with hardware terminals, card readers, and unified inventory that syncs between online and in-store sales in real time. For brands that sell everywhere their customers shop, this unified commerce layer is difficult to replicate on competing platforms without heavy custom integration work.

The Liquid templating language powers Shopify themes and is a minor friction point for developers coming from other frameworks, though the ecosystem of agencies and theme developers specializing in Shopify is vast. Hydrogen, Shopify's React-based framework for headless commerce, provides a modern alternative for brands building custom storefronts with the Storefront API while keeping Shopify's checkout and backend.

## Shopify Payments

Transaction fees on third-party gateways force merchants into Shopify Payments or accept margin erosion. URL structure imposes /products/, /collections/, and /blogs/ prefixes that cannot be removed, which frustrates SEO teams migrating from platforms with cleaner URL schemes. Proprietary Liquid code also creates portability friction — migrating a heavily customized Shopify theme to another platform requires rebuilding rather than exporting.

Merchants who value full data ownership, complex B2B workflows, or zero-fee third-party gateways should compare carefully against WooCommerce and BigCommerce before committing.`,
  sources: [
    { label: 'Shopify website', url: 'https://www.shopify.com' },
  ],
}
