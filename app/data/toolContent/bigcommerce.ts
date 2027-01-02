import type { ToolContent } from '~/types/toolContent'

export const bigcommerceContent: ToolContent = {
  overview: `A wholesale catalog might give different buyers different prices for the same item. Bring a sample product with several pack sizes and two buyer groups to a demo. Check the cart and exported order as well as the price shown on the product page.

## How BigCommerce works

Multi-storefront capabilities allow brands to run multiple storefronts from a single BigCommerce account with separate catalogs, themes, currencies, languages, and domains. A single company can operate a US retail store, a European localized store, and a wholesale portal all managed from one admin.

Headless commerce on BigCommerce is enabled through the Storefront API, a modern GraphQL-based API that lets developers build custom frontends in React, Vue, Next.js, or any framework while using BigCommerce's commerce engine, checkout, and backend. The platform's API-first architecture predates the headless trend and provides genuine flexibility for brands building bespoke shopping experiences. Pre-built integrations with Next.js and other frameworks reduce implementation time.

For common requirements like email marketing, reviews, subscriptions, and loyalty, quality apps exist. For specialized needs, merchants may need custom development or Zapier-based integrations rather than turnkey apps. Developer community and agency expertise are smaller than Shopify's, making specialized customization more difficult to source.`,
  sources: [
    { label: 'BigCommerce website', url: 'https://www.bigcommerce.com' },
  ],
}
