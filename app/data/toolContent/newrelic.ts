import type { ToolContent } from '~/types/toolContent'

export const newrelicContent: ToolContent = {
  overview: `A booking page can feel slow even when the average server response looks healthy. Compare the slowest requests with a typical one and isolate the part that waited longest. Prioritize a change by how many customers encounter the delay as well as how extreme it is.

## How New Relic works

Traditional monitoring involved separate tools for applications, infrastructure, logs, and traces. Each tool provided isolated visibility, required separate configuration, and created alert fatigue through redundant notifications. New Relic consolidates these capabilities, correlating data across monitoring dimensions to provide complete system understanding.

New Relic instruments applications to track response times, throughput, error rates, and transaction traces. The platform identifies performance bottlenecks — slow database queries, external API delays, inefficient code paths. Developers see exactly where applications spend time and what causes slowdowns.

When a user request traverses multiple services, New Relic traces the complete journey showing latency at each step. New Relic collects metrics from physical servers, virtual machines, Docker containers, Kubernetes clusters, and cloud services across AWS, Google Cloud, and Azure. Real-time dashboards display system health while automated alerts notify about resource exhaustion, failures, or performance degradation.

Rather than SSHing into servers to grep logs, New Relic collects logs from all infrastructure components into searchable interfaces. Logs correlate with metrics and traces, enabling investigation from high-level symptoms down to specific log entries.

NRAI (New Relic AI) provides AI-powered insights across the platform. The AI automatically detects anomalies, correlates issues across services, and suggests remediation steps. Rather than requiring manual investigation of dashboards, NRAI surfaces important issues and provides context for resolution.

New Relic natively supports OpenTelemetry standards for instrumentation, so teams can instrument applications once and send data to multiple observability platforms. Teams create custom dashboards displaying metrics, logs, traces, and events in unified views. The visualization flexibility accommodates different use cases from executive overviews to operational debugging interfaces.

Alerting and notification systems route issues to appropriate teams. Alerts trigger based on metric thresholds, anomaly detection, log patterns, or custom conditions. Notifications route to Slack, PagerDuty, email, or webhooks. Alert policies group related alerts and prevent notification storms during incidents.

When errors occur, New Relic records stack traces, request parameters, user context, and related logs. Developers see error patterns, frequency, and impact without manual error reporting. New Relic runs automated tests from global locations, checking API endpoints, website availability, and user journeys.

Teams must actively manage data ingest through sampling, retention policies, and alert tuning to control costs. Performance with very high cardinality data requires optimization.`,
  sources: [
    { label: 'New Relic website', url: 'https://newrelic.com' },
  ],
}
