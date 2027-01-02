import type { ToolContent } from '~/types/toolContent'

export const supabaseContent: ToolContent = {
  overview: `A directory with multiple publishers can keep organizations, editors and listings in related tables. Decide whether publication rights belong to one person or everyone with a particular team role.

Files such as unpublished cover images need the same attention as database records when an editor leaves a team.

## How Supabase works

When you create a Supabase project you get a real Postgres instance, accessible with any Postgres client, psql, pgAdmin, an ORM like Prisma or Drizzle, or the platform's own Studio dashboard. You can write SQL migrations, use views and materialised views, define functions in plpgsql, and install extensions. pgvector is available for embeddings and semantic search, PostGIS for geospatial queries, pg_cron for scheduled jobs, and pg_net for outbound HTTP calls from inside the database.

PostgREST inspects the schema and exposes a REST endpoint for every table and view, and a GraphQL layer is also available. Client libraries for JavaScript, TypeScript, Flutter, Swift, Kotlin, Python and others wrap these endpoints with a query builder, so reading and writing data from an app takes a few lines rather than a backend service.

Authentication is handled by GoTrue, supporting email and password with confirmation flows, magic links, phone and SMS one-time codes, passkeys, and OAuth with Google, Apple, GitHub, Microsoft.

Storage provides object storage with an S3-like API for user uploads such as images, video and documents, with access controlled by the same RLS policy system, plus on-the-fly image transformation and resizing. Edge Functions run TypeScript and JavaScript on Deno at the edge for logic that should not live in the database or the client, such as calling third-party APIs with secrets, handling webhooks or orchestrating multi-service workflows. Realtime broadcasts database changes over WebSockets so clients can subscribe to inserts, updates and deletes on a table or filtered query, and there are also presence and broadcast channels for collaborative features.

## Auth and Storage

Supabase gives you relational integrity, SQL and portability at the cost of a younger ecosystem and less mobile-specific tooling. Neon and PlanetScale are serverless Postgres or MySQL platforms that focus purely on the database and leave auth and storage to you. If you already run Postgres somewhere and only need auth, you may not need Supabase at all.

Because the bill is driven by usage, the costs that surprise people are egress, compute sizing and monthly active users rather than the base fee. RLS policies must be written carefully, and debugging permission errors is harder than debugging application code. The ecosystem of tutorials and third-party integrations is smaller than Firebase's, for native mobile. There is no built-in equivalent to Firebase's Crashlytics, Remote Config or A/B testing, so those come from elsewhere.

Supabase fits startups and small teams building web or mobile products who want a relational database, auth and storage assembled quickly without hiring a platform engineer. It fits products where data relationships matter, such as marketplaces, dashboards, internal tools and any application with real reporting needs. It fits teams that value portability and want an exit path from the vendor. It does not fit teams building offline-first mobile apps where Firebase's client SDK maturity is decisive, organisations that need a fully managed enterprise database with a support contract from a hyperscaler, or projects so small that a single SQLite file would do.`,
  sources: [
    { label: 'Supabase website', url: 'https://supabase.com' },
  ],
}
