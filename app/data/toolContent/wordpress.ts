import type { ToolContent } from '~/types/toolContent'

export const wordpressContent: ToolContent = {
  overview: `A publication can start with ordinary posts and categories. When every story needs a byline, review date and related links in a fixed position, decide which parts belong in a shared template. With a block theme, the Site Editor lets you work on templates as well as site-wide styles.

WordPress.com is a hosted service. Instructions about installing extensions or maintaining a server may differ depending on which setup you use. Write down who controls the domain, hosting account and backups before handing a site to a client.

## How WordPress works

You own your database, your content, your themes, and your plugins. When you build on WordPress, you can switch hosting providers, rebuild the frontend, or migrate to an entirely different architecture without losing a single piece of content.

Content creators build pages by combining reusable blocks for paragraphs, headings, images, galleries, buttons, columns, tables, and embeds. Block patterns provide pre-designed layouts that can be inserted with one click and customized visually. For non-technical users, Gutenberg delivers design flexibility without requiring Elementor, Divi, or similar third-party builders.

Popular plugins like Yoast SEO and Rank Math deliver search engine optimization. MemberPress and Restrict Content Pro power subscription communities. Plugins like Yoast SEO and Rank Math provide granular control over meta tags, XML sitemaps, schema.org structured data, breadcrumbs, canonical URLs, and social sharing metadata.

WooCommerce inherits WordPress's flexibility, SEO capabilities, and ownership model while adding product catalogs, shopping carts, checkout, payment gateways, shipping calculations, and order management. For WordPress-native businesses, WooCommerce is the natural commerce layer rather than migrating to Shopify or BigCommerce.

## Themes

Modern themes built on Full Site Editing allow complete visual customization through the WordPress Customizer and Site Editor without touching code.

Performance optimization on WordPress requires more attention than on hosted platforms. Caching plugins like WP Rocket and W3 Total Cache, image optimization through ShortPixel or Imagify, lazy loading, CDN integration through Cloudflare or BunnyCDN, and database optimization tools all contribute to fast-loading sites. Modern hosting providers specializing in WordPress — Kinsta, WP Engine, Flywheel, SiteGround — deliver server-level optimizations including object caching, PHP 8.x, and HTTP/3 that improve Core Web Vitals. For performance-critical sites, this optimization work is non-optional but achievable with the right stack and hosting partner.

Modern development workflows using tools like Local by Flywheel for local development, Bedrock for dependency management, and Composer for package installation bring WordPress development in line with contemporary software engineering practices. Plugin conflicts between incompatible extensions remain a real operational hazard, and the sheer number of available plugins can overwhelm new users choosing between similar options. The PHP-based architecture, while mature and well-understood, is less fashionable than modern JavaScript frameworks among some developer communities.`,
  sources: [
    { label: 'WordPress website', url: 'https://wordpress.org/documentation/article/site-editor/' },
    { label: 'WordPress hosting options', url: 'https://wordpress.com/support/com-vs-org/' },
  ],
}
