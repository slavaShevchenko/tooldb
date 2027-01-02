import type { ToolContent } from '~/types/toolContent'

export const renderContent: ToolContent = {
  overview: `For a reporting app, return a confirmation from the web service and let a worker prepare the file. This keeps the browser from waiting on a large export. It also creates a second process to monitor when a customer says the report never arrived.

## How Render works

Render detects frameworks through buildpacks (Node.js, Python, Ruby, Go, Rust, Elixir) or executes Dockerfiles for custom configurations. Preview environments spin up for pull requests, enabling testing before merging to production. Node.js, Python, Go, Ruby, Rust, PHP, Java, Elixir, and Docker containers all deploy with consistent workflows. Services auto-scale based on traffic, support custom domains with automatic SSL, and integrate with environment variables for configuration.

Build commands and output directories configure automatically for popular frameworks. Render handles automated backups with point-in-time recovery, version upgrades, scaling, and monitoring. Databases connect to services through private networking without traversing public internet. Workers process queues, run scheduled tasks, and execute long-running operations separate from web services. Cron jobs trigger on schedules for data sync, report generation, and maintenance tasks.

All services within a Render project communicate through private networks without public internet exposure. Services have clear monthly prices based on resources (CPU, RAM, disk). Deployments, logs, metrics, and resource usage appear in unified interfaces. Teams troubleshoot issues, monitor performance, and manage infrastructure without configuring separate monitoring tools. Alerts notify about deployment failures, resource exhaustion, or application errors.`,
  sources: [
    { label: 'Render website', url: 'https://render.com' },
  ],
}
