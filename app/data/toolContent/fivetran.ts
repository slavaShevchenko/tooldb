import type { ToolContent } from '~/types/toolContent'

export const fivetranContent: ToolContent = {
  overview: `A reporting team combining orders and support tickets can automate the transfer and work on matching customer identifiers downstream. A connector can move both datasets successfully while leaving you with two records for one customer. Agree on the matching rule before building the dashboard.

## How Fivetran works

Traditional data integration required building and maintaining custom ETL pipelines — writing extraction scripts, handling API changes, managing schema migrations, monitoring failures, and debugging issues. When Salesforce adds new fields or Stripe changes their API, Fivetran handles updates automatically without customer intervention.

When source systems add, remove, or modify fields, traditional ETL pipelines break or require manual updates. Fivetran automatically detects schema changes and propagates them to destination warehouses without pipeline failures or data loss. Rather than spending time building and fixing data pipelines, data teams focus on analytics, modeling, and business insights. Fivetran handles the undifferentiated heavy lifting of data movement while teams add value through transformation and analysis.

Fivetran integrates with Snowflake, Google BigQuery, Amazon Redshift, Databricks, Azure Synapse, and other modern data warehouses. Data lands in warehouses in optimized formats ready for analysis. Incremental sync minimizes data transfer and warehouse load. Rather than full data extracts on each sync, Fivetran transfers only changed records since the last sync.

## Data Transformations

Fivetran provides built-in SQL transformations for common data modeling needs. Fivetran provides monitoring showing sync status, data volumes, latency, and error rates. Alert notifications inform teams about issues requiring attention. Private networking options through VPC peering prevent data traversing public internet.

The built-in transformations handle common needs but complex data modeling requires dbt or custom SQL beyond Fivetran's scope. The opinionated approach means less customization than custom ETL. Fivetran makes decisions about sync frequency, data formats, and schema handling that may not match every use case. Organizations with specific requirements might need custom integration development alongside Fivetran.`,
  sources: [
    { label: 'Fivetran website', url: 'https://fivetran.com' },
  ],
}
