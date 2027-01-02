import type { ToolContent } from '~/types/toolContent'

export const planetscaleContent: ToolContent = {
  overview: `Before comparing configurations, identify which queries must read several customers’ records at once. Splitting data by customer can suit a busy application while making a company-wide report more involved. Bring a real query plan to the architecture discussion.

## How PlanetScale works

Developers create branches of their database schema to test migrations safely before deploying to production. Each branch provides an isolated schema copy where developers can add columns, create indexes, and modify tables without affecting production. Branches merge through pull request workflows familiar from code development.

Traditional MySQL ALTER TABLE statements lock tables during execution, causing application downtime or degraded performance for large tables. PlanetScale executes schema changes using online DDL techniques that don't lock tables, allowing applications to continue serving traffic throughout migrations.

Developers propose schema modifications through deploy requests, which automatically analyze impact, run compatibility checks, and identify potential issues. Reviews by team members catch problems before production deployment. Automated rollback capabilities revert problematic changes quickly if issues emerge after deployment.

## Database Branching

Vitess handles query routing, sharding, and replication across multiple database nodes automatically. Applications connect to PlanetScale as if using a single MySQL instance while queries distribute across the cluster. Applications using MySQL drivers, ORMs, and tools work with PlanetScale without modifications. Developers use existing MySQL expertise, tools, and ecosystem. The platform supports standard SQL syntax, stored procedures, triggers, and foreign keys.

Teams monitor query performance, analyze slow queries, view schema history, and manage branches through an interface. The console displays metrics, logs, and alerts helping teams understand database behavior and optimize performance. As applications continue growing in complexity and data volume, PlanetScale's approach to MySQL infrastructure provides the foundation for scalable, reliable database operations.`,
  sources: [
    { label: 'PlanetScale website', url: 'https://planetscale.com' },
  ],
}
