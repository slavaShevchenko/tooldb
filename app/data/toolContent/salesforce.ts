import type { ToolContent } from '~/types/toolContent'

export const salesforceContent: ToolContent = {
  overview: `For a business selling through partners, one deal may involve a distributor, a buyer and several decision makers. Bring that example to a configuration session. See how the forecast treats the deal and who maintains those relationships after the initial rollout.

## How Salesforce works

Sales Cloud is the CRM core that most enterprise sales teams interact with daily. The platform provides lead and opportunity management, account and contact records, activity tracking, forecasting, territory management, and CPQ (configure-price-quote) for complex sales processes.

Apex code enables custom server-side logic for complex automation beyond what declarative tools can handle. Lightning Web Components enable custom user interfaces for specialized workflows. The Lightning Platform extends Salesforce beyond CRM into a full application development platform capable of building custom business applications.

Einstein AI is Salesforce's artificial intelligence layer integrated throughout the platform. Einstein Lead Scoring predicts which leads are most likely to convert based on historical patterns. Einstein Activity Capture automatically logs emails and calendar events to the correct records. Einstein Conversation Insights transcribes and analyzes sales calls for coaching opportunities.

Ongoing administration requires dedicated Salesforce administrators, either in-house or contracted, to maintain customizations, manage user permissions, and build new workflows. Complex matrix organizations with overlapping territories, industry specializations, and account hierarchies can be modeled with assignment rules that automatically route leads and opportunities to the correct reps.

## Custom Objects & Flows

Custom report types can combine data from any object, including custom objects, with complex filters and cross-filters. Dashboards provide real-time visibility into sales performance across territories, products, and time periods. Tableau CRM adds predictive analytics, AI-driven insights, and advanced data visualization.

Mobile apps for iOS and Android are full-featured, covering most desktop functionality including custom objects, workflows, and offline access. Salesforce Mobile Plus provides advanced offline capabilities for field teams working in areas with limited connectivity.

The platform requires dedicated administrators and often consultants to maintain. Pipedrive, Close, and Copper have won SMB sales teams that need focused CRMs without enterprise complexity.`,
  sources: [
    { label: 'Salesforce website', url: 'https://www.salesforce.com' },
  ],
}
