import type { ToolContent } from '~/types/toolContent'

export const openCartContent: ToolContent = {
  overview: `A merchant with unusual checkout requirements can evaluate extensions against a working copy of the store. Test the interactions between discounts and shipping before upgrading several extensions together. Otherwise it can be difficult to identify which change broke a total.

## How OpenCart works

One installation and one admin panel can run several storefronts, each with its own domain, theme, currency, language, tax settings, shipping methods and product catalog, while sharing a single administrator base and an inventory pool where desired.

Coupons, gift vouchers and a built-in affiliate program with commission tracking and payouts are included in the core rather than requiring extensions. Orders, invoices, credit notes, returns under a returns authorization workflow and customer accounts are all handled in the admin.

The core installation includes a solid set of payment and shipping modules, but most real deployments add several paid extensions. It exposes a large amount of configuration in nested menus, with user groups and permissions per administrator, an event and modification system for extension hooks, a built-in backup and restore tool, sales and product reports, and template editing in some versions.

## Multi-Store Admin

The merchant is responsible for hosting, PHP and database versions, SSL, backups, patching, performance tuning and PCI scope for whatever payment method is used. Total cost of ownership is therefore not zero. Real costs are hosting, a domain, an SSL certificate, a commercial theme, the extensions a store actually needs, and developer time for setup, customization, upgrades and troubleshooting.

Default SEO output needs configuration for clean URLs, canonical tags and structured data, and good on-page SEO usually means an extension. There is no official headless or composable API story comparable to newer platforms, although a REST API exists and developers have built custom ones. Finding experienced OpenCart developers is harder in North America than in Europe or South Asia.

PrestaShop is similarly positioned, is strong in Europe, and leans more heavily on paid modules for features OpenCart includes in the core. Shopify costs a monthly subscription plus payment fees and removes all of the operational work. Shopware offers a more modern Symfony stack aimed at mid-market and enterprise budgets. For a merchant who values zero platform fees, multi-store capability and code ownership, and who has access to PHP development, OpenCart remains a defensible choice two decades after its first release.`,
  sources: [
    { label: 'OpenCart website', url: 'https://www.opencart.com/' },
  ],
}
