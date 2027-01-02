import type { ToolContent } from '~/types/toolContent'

export const datadogContent: ToolContent = {
  overview: `An online store sees checkout slow down after a deployment. Put request duration, application errors and infrastructure load on the same timeline before deciding what to roll back. Consistent service names matter when the web app and its workers report different parts of the same transaction.

## How Datadog works

Each tool required separate configuration, provided isolated visibility, and created alert fatigue through redundant notifications. Datadog consolidates these capabilities, correlating data across monitoring dimensions to provide complete system understanding. Datadog collects metrics from servers, containers, Kubernetes clusters, serverless functions, and cloud services across AWS, Google Cloud, Azure, and other providers. The platform handles diverse infrastructure types through a unified agent and extensive integrations. Real-time dashboards display system health while automated alerts notify about issues.

Application Performance Monitoring (APM) traces requests across distributed systems. When a user request traverses multiple microservices, databases, and external APIs, APM traces the complete journey showing latency at each step. Developers see exactly where applications spend time rather than guessing.

Rather than SSHing into servers to grep logs, Datadog collects logs from all infrastructure components into searchable, filterable interfaces. Log patterns emerge through automatic clustering, and logs correlate with metrics and traces for complete issue investigation.

## Infrastructure Monitoring

Teams create custom dashboards displaying metrics, logs, traces, and events in unified views. The visualization flexibility accommodates different use cases — executive overviews, operational dashboards, and debugging interfaces. Alerting and notification systems route issues to appropriate teams. Alerts trigger based on metric thresholds, anomaly detection, log patterns, or custom conditions. Notifications route to Slack, PagerDuty, email, or webhooks. Alert grouping and deduplication prevent notification storms during incidents.

Datadog runs automated tests from global locations, checking API endpoints, website availability, and user journeys. Browser tests simulate real user interactions, verifying that applications function correctly from user perspective. Teams must actively manage monitoring spend through alert tuning and data retention policies. Small applications with simple architectures may find Datadog's feature set excessive for their needs.

The platform's unified approach, extensive integrations, and AI-powered insights provide essential infrastructure for engineering organizations operating complex distributed systems.`,
  sources: [
    { label: 'Datadog website', url: 'https://datadoghq.com' },
  ],
}
