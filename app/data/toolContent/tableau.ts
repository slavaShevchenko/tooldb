import type { ToolContent } from '~/types/toolContent'

export const tableauContent: ToolContent = {
  overview: `A regional manager can compare revenue and margin across stores, then narrow the view to the product category behind a change. Put the number of orders next to the percentage. A dramatic movement at a small location may be the result of a single return.

## How Tableau works

Before Tableau, creating data visualizations required programming skills or complex configuration. From simple bar charts to complex geographical maps, network diagrams, and statistical visualizations, Tableau handles diverse visualization needs with professional results. The visualization quality makes Tableau outputs suitable for executive presentations, published reports, and customer-facing dashboards.

The integration extends to Marketing Cloud, Service Cloud, and other Salesforce products. Organizations invested in Salesforce ecosystem benefit from unified analytics across customer touchpoints. Extracts pull data into Tableau's optimized engine for fast performance on large datasets. Teams choose connection types based on data freshness requirements and performance needs, optimizing for each use case.

Before analyzing data, teams often need to clean, combine, and reshape it. Tableau Prep provides visual interfaces for these data preparation tasks without requiring SQL or ETL tools. Users profile data, join tables, pivot columns, and clean values through interfaces, preparing data for analysis in Tableau.

Dashboards arrange multiple charts, filters, and interactive elements into views. Interactive filters apply across visualizations, enabling viewers to explore data independently. Actions link visualizations, clicking one chart filters others. Tableau Server enables self-hosted deployment on organizational infrastructure for maximum control.

Tableau dashboards adapt to mobile devices, enabling stakeholders to access insights from phones and tablets. Mobile-specific dashboards optimize for touch interaction and smaller screens. Calculated fields using Tableau's formula language create custom metrics and dimensions.

Tableau Public enables anyone to create and share visualizations publicly, creating a showcase of data storytelling and learning resource. Teams must understand Tableau's performance characteristics for optimal experience.`,
  sources: [
    { label: 'Tableau website', url: 'https://tableau.com' },
  ],
}
