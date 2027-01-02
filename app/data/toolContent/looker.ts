import type { ToolContent } from '~/types/toolContent'

export const lookerContent: ToolContent = {
  overview: `Sales and finance may both report revenue while treating credits differently. A shared definition can reconcile the two reports if the teams agree on the business rule. Someone will still need to update the model when the billing system changes or a new type of adjustment appears.

## How Looker works

The platform's emphasis on governed, reusable data models distinguishes it from self-service BI tools that prioritize ease-of-use over consistency. LookML is a declarative language for defining data models — specifying dimensions, measures, relationships, and business logic in version-controlled code files. When marketing defines "active user" one way and finance another, LookML enforces a single company-wide definition.

Without centralized data governance, different teams calculate metrics differently — marketing might measure revenue by booking date while finance uses cash receipt date. The Explore interface provides self-service data access within governed boundaries. Business users build queries through drag-and-drop interfaces using pre-defined dimensions and measures from LookML models.

Looker queries BigQuery efficiently using symmetric aggregates, persistent derived tables, and query optimization techniques specific to BigQuery's architecture. The platform understands BigQuery's columnar storage and distributed processing, generating optimized SQL that performs well even with datasets.

## LookML Modeling

Analytics engineers write LookML in a web-based IDE with syntax highlighting, validation, version control integration, and testing capabilities. Changes flow through development, staging, and production environments following software development practices. You can take actions directly from dashboards — creating Salesforce records, sending Slack notifications, updating databases, or triggering webhooks.

Dashboards, Looks (saved queries), and Explores organize in folders with permissions controlling access. Looker connects with Google Analytics, Google Ads, Google Sheets, and other Google products. Small teams without dedicated data engineers may struggle with model development and maintenance.`,
  sources: [
    { label: 'Looker website', url: 'https://cloud.google.com/looker' },
  ],
}
