import type { ToolContent } from '~/types/toolContent'

export const metabaseContent: ToolContent = {
  overview: `A support lead wants to see unresolved tickets by age. Define whether a reply from an agent resets the clock and compare the oldest cases with the original queue. Once the number is trusted, a shared dashboard can replace repeated spreadsheet exports.

## How Metabase works

The open-source platform's visual query builder, simple setup, and beautiful visualizations enable teams from zero to insights in minutes rather than weeks. Install Metabase through a single Docker command or JAR file, connect your database, and immediately start querying data. No complex configuration, no data warehouse setup, no modeling languages to learn.

Business users construct queries through interfaces — selecting tables, adding filters, grouping data, and creating visualizations through clicks rather than code. The clean visualization design prioritizes clarity over complexity. Metabase generates beautiful charts, tables, and maps with sensible defaults. Visualizations adapt automatically to data characteristics — time series become line charts, categorical data becomes bar charts, geographic data becomes maps.

Users arrange questions into dashboards with filters applying across all visualizations. Metabase analyzes connected databases, suggesting interesting questions and visualizations based on data characteristics. The automatic exploration accelerates data understanding for new datasets. The active community contributes features, reports bugs, and provides support.

The query caching improves performance for frequently accessed data. Metabase caches query results, reducing database load and improving response times for common questions. Cache duration configures per question based on data freshness requirements. Complex queries on datasets may perform slowly without proper database indexing or query optimization. Teams must understand database performance principles for optimal Metabase experience.`,
  sources: [
    { label: 'Metabase website', url: 'https://metabase.com' },
  ],
}
