import type { ToolContent } from '~/types/toolContent'

export const prestaShopContent: ToolContent = {
  overview: `A retailer replacing a custom shop should test the most complicated product in the catalog first. A product with several variations, special pricing and unusual delivery rules may expose requirements a simple demo misses.

## How PrestaShop works

PrestaShop serves small and mid-sized merchants who want to own their storefront code, avoid platform fees and revenue share, and operate in markets with several languages, currencies and tax regimes. Its installed base is concentrated in France, Spain, Italy, Poland, Portugal, Belgium and across Latin America, where a large network of agencies and developers supports it, and it is noticeably less common in North America than Shopify, WooCommerce or BigCommerce.

The open-source core continues to be developed publicly, with community contributions, regular minor releases and a major version line that modernizes the Symfony foundation and the admin experience. Stock management covers quantities, warehouse locations in the advanced stock module, back-order states, low-stock alerts and movements tied to orders. A catalog mode runs the same installation as a product showcase without checkout, which agencies use for B2B lead sites.

Localization and tax handling reflect the platform's European origin. Tax rules are defined per country, region and product tax class, with support for VAT identification numbers for business customers, intra-community exemptions and display of prices with or without tax depending on the customer's context. The merchant configures it, and getting multi-country VAT right remains an operational task rather than a platform service.

## Localization

Several features that competing platforms include in the core, such as faceted navigation and a page builder, are paid modules here. Multi-store is native and mature, allowing a group of shops to share customers or catalogs while presenting different domains, currencies and designs, which suits agencies running regional storefronts from one installation.

The ecosystem is regionally uneven, with excellent developer availability in southern and eastern Europe and Latin America and far less in the United States and United Kingdom. Default themes are functional rather than distinctive, so a strong storefront design means buying or building one.

Shopify removes the operational burden entirely at the price of a subscription, payment fees and limited code ownership. For a European merchant who wants control, localization depth and a strong regional talent pool, PrestaShop remains a rational choice.`,
  sources: [
    { label: 'PrestaShop website', url: 'https://www.prestashop.com' },
  ],
}
