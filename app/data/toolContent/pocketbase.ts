import type { ToolContent } from '~/types/toolContent'

export const pocketbaseContent: ToolContent = {
  overview: `An internal inventory prototype can start with one executable and a few collections. Plan a restore exercise before staff depend on it. Keeping deployment small also puts responsibility for backups, upgrades and recovery on whoever operates that instance.

## How PocketBase works

Built with Go and embedded SQLite, PocketBase provides realtime database, authentication, file storage, and admin dashboard — everything needed for small to medium applications. Download one file, run it, and you have a complete backend with database, authentication, file storage, API endpoints, and admin interface. No Docker configurations, no dependency management, no service orchestration, no environment variables hell.

Clients subscribe to database queries and receive instant notifications when matching data changes. PocketBase manages subscription lifecycle, change detection, and client notification automatically. After starting PocketBase, developers access a beautiful admin interface for creating collections (tables), defining fields with validation rules, managing users, viewing data, and configuring settings.

PocketBase provides email/password registration and login, OAuth2 integration with Google, GitHub, Facebook, and other providers, password reset flows, email verification, and user management. File storage handles uploads with validation and processing. Users upload files through the API, and PocketBase validates file types, sizes, and dimensions before storing them. Files can store locally or in external S3-compatible storage for scalability.

Running PocketBase in production involves executing the binary with appropriate flags, configuring a reverse proxy for SSL, and setting up backups. The single executable compiles for Windows, macOS, Linux, and various architectures. Developers run the same backend locally on their development machines and in production servers.

Production deployments need manual backup strategies, failover configurations, or load balancing setups. The ecosystem, while growing, doesn't match larger platforms.`,
  sources: [
    { label: 'PocketBase website', url: 'https://pocketbase.io' },
  ],
}
