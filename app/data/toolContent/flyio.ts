import type { ToolContent } from '~/types/toolContent'

export const flyioContent: ToolContent = {
  overview: `A small team can deploy a service that needs a persistent process and decide how much CPU and memory it requires. Keep the database location in the picture. Moving the web process closer to users may add time to every database round trip.

## How Fly.io works

Users expect instant responses regardless of location, but traditional cloud architectures force requests to travel to centralized data centers and back. The Machines API allows programmatic creation, destruction, starting, and stopping of VMs in milliseconds via simple API calls. Developers build auto-scaling systems, on-demand compute environments, and ephemeral infrastructure that exists only when needed.

Fly.io replicates data across regions automatically, providing low-latency read access from any region while maintaining consistency. Write operations route to the primary region while reads distribute globally. Major metropolitan areas have multiple points of presence. The network continues expanding based on user demand and strategic coverage needs.

Automatic traffic routing sends users to the nearest application instance. Fly.io's proxy layer intelligently routes requests based on user location, application instance health, and capacity. Users automatically connect to optimal instances without DNS configuration or routing complexity.

## Global Deployment

Applications in different regions communicate through Fly.io's private network without traversing public internet. Commands like "fly launch," "fly deploy," and "fly status" handle common operations intuitively. Developers manage infrastructure using the same tools they use for application development.

The global distribution and edge concepts require understanding distributed systems principles. The platform's power comes with responsibility for understanding how distributed applications behave across regions. The observability tooling, while adequate, doesn't match enterprise monitoring platforms. The platform provides essential metrics and logs but not observability suites.

Fly Postgres works well for many applications but teams needing specialized databases (Redis clusters, Cassandra, etc.) must manage these separately or use Fly.io for compute only.`,
  sources: [
    { label: 'Fly.io website', url: 'https://fly.io' },
  ],
}
