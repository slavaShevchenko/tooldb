import type { ToolContent } from '~/types/toolContent'

export const screamingfrogContent: ToolContent = {
  overview: `After changing a URL structure, start with the links that send visitors to missing pages. Fix the source of each link where possible. A redirect can preserve an old bookmark while the updated navigation points directly to the destination.

## How Screaming Frog works

Screaming Frog crawls entire websites, analyzing every page for technical SEO factors — titles, descriptions, headings, status codes, redirects, canonical tags, hreflang. Screaming Frog identifies all broken internal and external links, redirect chains, and redirect loops that harm user experience and waste crawl budget.

The tool visualizes site architecture showing page depth, internal linking patterns, and crawl paths. The crawler identifies duplicate titles, descriptions, and content that confuse search engines about which pages to rank. Screaming Frog reports HTTP status codes for every URL, identifying server errors, redirect issues, and pages returning unexpected responses.

Advanced users configure custom extraction rules pulling specific data from pages — prices, dates, custom elements — enabling specialized audits beyond standard SEO factors. Integration with analytics and Search Console enriches data. Screaming Frog integrates with Google Analytics and Search Console, combining crawl data with performance metrics showing which pages drive traffic and conversions, prioritizing optimization efforts on high-value pages.`,
  sources: [
    { label: 'Screaming Frog website', url: 'https://www.screamingfrog.co.uk/seo-spider/tutorials/broken-link-checker/' },
  ],
}
