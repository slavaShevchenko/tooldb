import type { ToolContent } from '~/types/toolContent'

export const agencyanalyticsContent: ToolContent = {
  overview: `Build a sample report for a client with two locations. Give each location its own data source and reuse the report layout. Before scheduling delivery, change one account connection and make sure no other client’s figures appear.

## How AgencyAnalytics works

Clients see the complete picture of marketing performance without the agency spending days assembling it each month. White-label dashboards and reports carry your agency branding rather than AgencyAnalytics branding, creating a professional client experience that reinforces your value. Custom domains, branded login portals, and custom color schemes make the platform feel like proprietary technology you built rather than a third-party subscription.

Schedule PDF or email reports to deliver weekly, monthly, or quarterly with custom commentary templates. Reports can include dynamic sections that update automatically alongside static context explaining results and strategy adjustments. AgencyAnalytics supports goal tracking, ROI calculations, custom metrics, and cross-channel attribution models that go beyond what individual platform dashboards provide.`,
  sources: [
    { label: 'AgencyAnalytics website', url: 'https://agencyanalytics.com' },
  ],
}
