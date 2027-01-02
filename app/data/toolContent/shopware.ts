import type { ToolContent } from '~/types/toolContent'

export const shopwareContent: ToolContent = {
  overview: `A distributor selling to the public and trade buyers can test the same product under two accounts. Check the whole order path. Negotiated terms can appear correctly on a product page and still be lost when a quote becomes an order.

## How Shopware works

Commercial editions are sold as subscriptions and add enterprise features, official support, service level agreements, cloud hosting options and access to the commercial B2B components.

Shopware 6 is built on Symfony, uses Twig for templating, Vue.js for the administration and MySQL or MariaDB for persistence, and supports Elasticsearch or OpenSearch for catalog search, Redis for caching and RabbitMQ for asynchronous messaging. Everything is exposed through a Store API and an administration API, which makes headless and composable implementations practical rather than theoretical. Shopware publishes a Frontends framework with starter templates for Vue and React, so a team can replace the storefront entirely while keeping Shopware as the commerce engine. Extensions are written in PHP through the plugin system, or as JavaScript apps that communicate through webhooks and manifests and can run on a merchant's own infrastructure without touching Shopware's code.

The Flow Builder extends the same idea to automation, triggering sequences of actions from events such as an order being placed, a customer reaching a spend threshold or stock dropping. Content merchandising is handled by Shopping Experiences, a block-based visual editor for product pages, category pages, landing pages and campaign layouts. Blocks include product sliders, image galleries, text, video, forms and banners, and can be assigned to products in bulk, which lets a team run seasonal campaigns without developer involvement.

Languages use an inheritance model where a translation can fall back to a parent language, reducing duplication across dozens of locales. Currencies, tax rules per country and region, and legal requirements such as the base price per unit common in German retail are handled in the core, reflecting the platform's home market.

Finding experienced Shopware developers is straightforward in the DACH region and considerably harder elsewhere, a real factor for teams outside central Europe.

The Community Edition is self-hosted, and a production deployment needs a properly sized stack with search, cache and queue services, monitoring, backups and a patching process. Shopware and its partners offer cloud and managed hosting for the commercial editions, which removes much of that work at a price. A migration assistant covers moves from Shopware 5 and from Magento, WooCommerce and Shopify, though migrating a live catalog remains a project involving data mapping, redirects and testing.

The Community Edition does not include the commercial B2B Suite components, official support or SLAs, which are the reasons enterprises pay. Infrastructure costs for search, cache and queue services are non-trivial at catalog scale. The ecosystem is smaller than Shopify's app store and its center of gravity is European, which affects extension availability and hiring.

Shopware fits mid-market and enterprise retailers in Europe, especially in the DACH region, that want an open-source core with a commercial support path, need real B2B functionality alongside B2C, or want a headless, API-first architecture with Symfony-based development. It fits manufacturers moving to direct sales, merchants running multiple country storefronts from one installation, and agencies with PHP and Symfony capability. It does not fit micro-sellers, non-technical owners wanting a turnkey hosted service, or businesses where hiring Shopware developers is difficult and no partner relationship exists.`,
  sources: [
    { label: 'Shopware website', url: 'https://shopware.com' },
  ],
}
