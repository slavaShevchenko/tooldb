import type { ToolContent } from '~/types/toolContent'

export const ecwidContent: ToolContent = {
  overview: `A bakery selling both pickup orders and shipped gift boxes needs clear rules for mixed baskets. Test a basket containing both products and make sure the customer understands when and where each item will arrive.

## How Ecwid works

Ecwid by Lightspeed is a commerce module that attaches a working store to a website that already exists. Rather than asking a merchant to rebuild on a new platform, it provides a block of JavaScript and CSS that is pasted into a page, and it renders a catalog, product pages, cart and checkout inside the host site's own design.

Being part of a listed commerce group gives Ecwid access to payment processing and hardware partnerships that a standalone widget vendor would struggle to build, and it has pushed the product toward unified online and in-person selling.

Ecwid publishes plugins for WordPress, Wix, Weebly, Joomla, Drupal, Squarespace, Tumblr, Blogger and many hosted site builders, plus a plain HTML snippet for anything else. A WordPress user installs the plugin, connects an account and gets a store page without writing code. The same catalog also publishes to Facebook and Instagram shop surfaces, to Google Shopping, to Amazon and to TikTok, with inventory synchronized across channels so an item sold in one place is deducted everywhere.

Catalog and inventory handling is more capable than the widget framing suggests. Products support variants, options, weight, dimensions, per-product shipping classes and digital files with download limits. Orders are managed in a single admin with statuses, tracking numbers, refunds, invoices, customer records and staff accounts carrying restricted permissions. Tax configuration covers flat rates, per-region rates and automated calculation through third-party services in supported countries, and shipping supports flat rates, weight and price based tables, real-time carrier quotes through integrations, local pickup and delivery, plus label printing through partners such as Shippo.

## Store Widget

A seller at a market stall can scan a barcode or pick a product, take a card payment through a connected reader, print or email a receipt and see the sale reflected in online inventory immediately. Restaurants and cafes can generate QR codes that open a menu and take orders for pickup or table delivery, which is a direct nod to Lightspeed's hospitality business.

The Instant Site offers a small set of design presets, sections and layout options, enough for a credible single-page store but not for a large merchandised site. The difference from Shopify, BigCommerce and Squarespace is structural. A merchant with years of blog posts, an established domain, working organic rankings and a CMS they like can add commerce without touching any of it.

Because the store renders inside a host page, page speed depends on the host theme as well as on Ecwid's own scripts. For a merchant who already has an audience and a website, Ecwid is usually the lowest-risk route to taking the first order.`,
  sources: [
    { label: 'Ecwid website', url: 'https://www.ecwid.com' },
  ],
}
