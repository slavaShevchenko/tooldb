import type { ToolContent } from '~/types/toolContent'

export const grafanaContent: ToolContent = {
  overview: `An operations team can put API latency beside queue depth and database load. Agree on the time window and units first. A one-minute peak can disappear entirely beside a chart averaged over an hour, even when both panels show the same incident.

## How Grafana works

Whether self-hosted for complete control or used through Grafana Cloud for managed convenience, Grafana provides the visualization layer for modern infrastructure and application monitoring. Grafana's source code is publicly available, so developers can audit functionality, understand implementation details, contribute improvements, and customize for specific needs.

Traditional monitoring involved separate tools for each data type — Prometheus for metrics, Elasticsearch for logs, Jaeger for traces. Grafana consolidates visualization and querying across all three, correlating data types to provide complete system understanding. When investigating an issue, teams see metrics, related logs, and traces in unified dashboards without switching tools.

Teams build custom dashboards with multiple panel types — time series graphs, gauges, heatmaps, tables, logs, traces. The visualization flexibility accommodates diverse monitoring needs from infrastructure metrics to business KPIs. Purpose-built for log management, Loki indexes log streams efficiently and enables fast log querying. The log exploration interface provides live tailing, filtering, and pattern detection. Logs correlate with metrics and traces, enabling investigation from high-level metrics down to specific log entries.

Tempo ingests and stores traces from distributed systems, enabling request tracing across microservices. The trace exploration interface shows request flows, latency breakdowns, and error propagation. Alerting and notification systems route issues to appropriate teams. Grafana evaluates alert rules based on metric thresholds, log patterns, or trace anomalies. Notifications route to Slack, PagerDuty, email, webhooks, and other channels. Alert grouping and deduplication prevent notification storms during incidents.

Organizations install Grafana on their own infrastructure, maintaining complete data sovereignty and customization options. Self-hosting serves organizations with strict data requirements or preference for infrastructure control. Community and official plugins add new panel types, data sources, and features. Plugins enable specialized visualizations, custom authentication methods, and integrations with niche tools.

Turnkey monitoring solutions like Datadog provide more out-of-box functionality at higher cost. The query complexity for advanced use cases requires expertise. Writing efficient PromQL queries, optimizing LogQL filters, or correlating across data types requires understanding query languages and data models. Teams benefit from learning these query languages to maximize Grafana's capabilities.

Dashboards querying time series ranges or high-cardinality metrics may experience slow load times. Teams must design dashboards and queries efficiently, using appropriate time ranges and avoiding unbounded queries. As monitoring requirements grow more complex with distributed systems and microservices, Grafana's flexible approach to observability visualization becomes essential infrastructure for teams wanting control over their monitoring stack.`,
  sources: [
    { label: 'Grafana website', url: 'https://grafana.com' },
  ],
}
