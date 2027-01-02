import type { ToolContent } from '~/types/toolContent'

export const magentoContent: ToolContent = {
  overview: `An existing store may be called Magento internally even after its hosting or licensing arrangements change. Identify the exact edition and extension versions before choosing an upgrade path. An estimate for a fresh storefront can miss years of custom checkout work.

## How Magento works

Adobe Commerce is the licensed commercial edition that adds enterprise modules, official support and an optional managed cloud deployment. Both share the same core codebase, so a store that starts on Open Source can be upgraded to Adobe Commerce without a rebuild. The platform targets mid-market and enterprise merchants, B2B distributors, and agencies that need catalog logic and checkout behaviour a hosted SaaS builder cannot express.

At the technical level Magento is a modular application built on PHP with Composer dependency management, MySQL or MariaDB for data, Elasticsearch or OpenSearch for catalog search, and Redis for caching and sessions. Nearly everything is a module, a plugin, an observer or an override, which means custom behaviour can be added without forking the core. Themes are assembled from layout XML, templates and compiled styles. Running the platform in production requires real infrastructure work, version-pinned dependencies and a developer who understands the module system.

Product types cover simple, configurable, grouped, bundled, virtual and downloadable items, with attribute sets that define which fields a product carries. Merchandising tools include catalog price rules, cart price rules, related product rules, layered navigation over custom attributes, and a drag-and-drop Page Builder for content blocks and landing pages. Adobe Commerce adds Content Staging, which lets teams schedule a promotion, a price change or a page revision to go live and expire at a set time from a calendar view.

Magento exposes both a REST API and a GraphQL API covering products, carts, customers, orders, inventory and CMS content. The GraphQL layer exists specifically for headless commerce, and Adobe ships PWA Studio as a reference React storefront that consumes it. Adobe Commerce installations can also be extended through Adobe App Builder, which runs custom code on Adobe's runtime rather than inside the store itself, keeping the core cleaner during upgrades.

## Multi-Store Management

The Adobe Commerce edition carries most of the enterprise capability. B2B features include company accounts with hierarchies of buyers and approvers, requisition lists, request-for-quote negotiation, credit limits, custom catalogs and price lists per customer, and sales representative roles. Marketing capability includes customer attributes, segmentation, targeted promotions and related product rules. Adobe layers in Live Search, Product Recommendations powered by its machine learning services, and connectors to Adobe Experience Manager and Real-Time CDP for merchants already invested in the Adobe stack. Inventory and order routing can be handled by Adobe's Order Management module for merchants with multiple warehouses and stores.

Shopify hosts the infrastructure, patches the software and restricts what the checkout can do, while Magento lets you own every layer and obliges you to operate it. Magento Open Source has no licence fee, but a production store still needs hosting sized for PHP workers, Elasticsearch and Redis, a CDN, paid extensions, and developer time for build, patching and upgrades. Adobe Commerce is licensed annually through a sales quote rather than a published price list.

Search requires Elasticsearch or OpenSearch, so a database-only setup is not supported. The admin interface is but dense, and there is no built-in email marketing, loyalty program or point of sale system. Skilled Magento developers command higher rates than general web developers, and the talent pool is smaller than it once was.`,
  sources: [
    { label: 'Magento website', url: 'https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/prerequisites/commerce' },
  ],
}
