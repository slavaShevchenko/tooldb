import type { ToolContent } from '~/types/toolContent'

export const pirschContent: ToolContent = {
  overview: `A directory can record outbound clicks by category and compare them with category page visits. Define whether a repeat click counts again before presenting the result as a conversion rate.

Avoid passing personal details through event labels or URLs. A product's cookie policy covers only part of a site's data collection.

## How Pirsch works

Because the approach does not use cookies or local storage, it falls outside the storage-and-retrieval provisions that drive consent requirements under European rules, and the vendor hosts in the European Union with data processing agreements available.

The tracking script is small, on the order of a kilobyte, and it is loaded asynchronously so it does not block rendering.

Feature coverage is deliberately close to what a standard analytics report contains. Real-time and historical dashboards show visitors, pageviews, sessions, bounce rate and visit duration. Content reporting ranks pages and shows scroll depth and time on page. Audience reporting covers country, city, language, device, browser, operating system and screen size. Conversion features include custom events with optional numeric values, funnels that measure progression through defined steps, and goal tracking. Data can be filtered by any dimension and by date range, dashboards can be shared publicly or privately, and retention settings control how long raw data is kept.

## Traffic Dashboards

A read-only REST API exposes the same data the dashboard shows, so reports can be pulled into internal dashboards, spreadsheets or a data warehouse. Matomo is the self-hosted full-featured alternative for organisations that want Google-Analytics-level capability under their own control. Pirsch's position within the group is a full-featured, developer-friendly option with funnels, an API, server-side tracking and EU hosting.

The pageview-based model means cost tracks traffic rather than team size, which is predictable for a growing site but requires attention if traffic spikes. Organic search keyword data is limited because search engines strip it.

Pirsch fits marketing sites, blogs, documentation, portfolios, small and medium ecommerce properties, agencies managing multiple client sites, and any team in or selling to the European Union for which a consent banner is an avoidable cost. It fits developers who care about page weight and want an API.`,
  sources: [
    { label: 'Pirsch website', url: 'https://pirsch.io' },
  ],
}
