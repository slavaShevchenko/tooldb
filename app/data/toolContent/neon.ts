import type { ToolContent } from '~/types/toolContent'

export const neonContent: ToolContent = {
  overview: `A developer can rehearse a schema change on a database branch before applying it to the shared environment. Keep the branch short-lived and use appropriately sanitized data. A successful migration on an old snapshot can still fail after new records arrive.

## How Neon works

Creating a branch takes seconds regardless of database size because Neon doesn't copy data — it creates a reference to existing storage, only duplicating modified pages. Developers create branches for every feature, run tests against isolated data copies, and merge changes back with confidence.

Neon stores data in object storage (similar to S3) while maintaining PostgreSQL compatibility. Storage scales automatically without provisioning limits, manual resizing, or capacity planning. Neon runs unmodified PostgreSQL, supporting all extensions, features, and tools that work with standard Postgres.

Neon's core technology is open source, so developers can audit code, understand architecture, and contribute improvements. Teams create branches for feature development, staging environments, QA testing, and CI/CD pipelines. Each branch provides an isolated database copy with production-like data. Pull request previews can include database branches showing schema changes and data impacts.

## Serverless Postgres

Developers can restore databases to any second within the retention window, enabling investigation of production issues by examining exact data states when problems occurred. Neon supports read replicas across regions, placing data physically close to users for minimal latency. Write operations route to primary regions while reads distribute globally.

The serverless architecture optimizes for cost and flexibility rather than maximum write throughput. The auto-scaling introduces minimal latency on cold starts after idle periods. Complex query performance depends on active compute resources. When compute scales down during idle periods, the first queries after reactivation take slightly longer as resources spin up.

As applications increasingly require flexible, scalable data layers, Neon's approach to modernizing PostgreSQL positions it as essential infrastructure for the next generation of database-driven applications.`,
  sources: [
    { label: 'Neon website', url: 'https://neon.com/' },
  ],
}
