import type { ToolContent } from '~/types/toolContent'

export const lookerstudioContent: ToolContent = {
  overview: `For a monthly marketing update, build a report with a date control and a short list of agreed measures. Check totals after connecting a second source. Joining daily spending to individual purchases can repeat the same daily cost on several rows and inflate the apparent budget.

## How Looker Studio works

Google product integration provides native connectivity to the marketing analytics ecosystem. For digital marketers working primarily with Google products, Looker Studio provides reporting without complex setup or third-party connectors. The drag-and-drop interface makes visualization creation accessible to non-technical users. Marketers, managers, and analysts create charts, tables, and maps without writing code or SQL. The visual interface provides immediate feedback as users build reports, enabling rapid iteration on visualizations.

Users connect data from Google Analytics, Google Ads, and CRM systems, then blend these sources based on common dimensions. Marketers correlate ad spend with website behavior and conversions in single dashboards. Interactive dashboards engage viewers through filters and drill-downs. Date range selectors, dropdown filters, and clickable charts enable viewers exploring data independently. A marketing manager can filter by campaign, a regional director can focus on their territory, and an executive can drill into specific metrics — all within the same dashboard.

## Interactive Dashboards

Multiple users edit dashboards simultaneously with real-time collaboration similar to Google Docs. Sharing permissions control who can view, comment, or edit. Google and community contributors share pre-built templates for common reporting scenarios — marketing performance, website analytics, sales dashboards. Users customize templates rather than building from scratch, reducing time-to-first-report.

Performance with very large datasets can become slow. Complex dashboards with many visualizations and filters can become sluggish.`,
  sources: [
    { label: 'Looker Studio website', url: 'https://docs.cloud.google.com/data-studio/welcome' },
  ],
}
