import type { ToolContent } from '~/types/toolContent'

export const browseaiContent: ToolContent = {
  overview: `For a public event calendar that permits automated access, follow a title, date and venue through a reschedule. Watch for a change in layout that silently puts a location in the date column. Prefer the publisher’s feed when one is available.

## How Browse AI works

The core workflow involves training a "robot" by performing the extraction task once in a real browser interface. Browse AI observes your interactions, learns which elements to target and how to navigate, and then repeats the process autonomously on your schedule. Robots can extract structured data like product prices, job listings, real estate listings, news headlines, or any information visible on a web page. The AI handles variations in page layout, dynamic content loading, and minor structural changes that typically break traditional scraping scripts.

Robots run hourly, daily, weekly, or on custom schedules, comparing new data against previous runs and triggering alerts when changes occur. Alerts can route to email, Slack, webhooks, or trigger downstream automations through Zapier. Integrations connect extracted data directly to Google Sheets, Airtable, Notion, Zapier, Make, and custom APIs without manual export-import cycles.`,
  sources: [
    { label: 'Browse AI website', url: 'https://browse.ai' },
  ],
}
