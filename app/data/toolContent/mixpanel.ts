import type { ToolContent } from '~/types/toolContent'

export const mixpanelContent: ToolContent = {
  overview: `A team interested in retention might start with users who sent a first invoice and ask how many sent another within a month. Count the right entity. Three employees sending invoices from one account can look like three separate businesses if identity rules are unclear.

## How Mixpanel works

Mixpanel helps product teams understand how users actually interact with applications — which features they use, where they drop off in conversion funnels, and what drives long-term retention. Funnel analysis reveals conversion patterns across user journeys. Mixpanel shows conversion rates at each step, identifies where users drop off, and segments funnels by user attributes.

Mixpanel tracks how often users return and which features drive retention. Teams can drill into individual user journeys to understand specific behaviors, debug issues, or understand power user patterns. Product managers and analysts build complex queries through visual interfaces — selecting events, adding filters, grouping data, and creating visualizations.

## Event Tracking

Mixpanel provides SDKs for iOS, Android, React Native, Flutter, and other mobile frameworks. Mobile teams track in-app events, user flows, and retention with the same capabilities available for web applications. Salesforce integration connects product usage with CRM data.

The platform's event-based tracking, funnel analysis, and retention metrics provide essential insights for product teams building engaging user experiences.`,
  sources: [
    { label: 'Mixpanel website', url: 'https://mixpanel.com/home/' },
  ],
}
