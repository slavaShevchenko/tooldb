import type { ToolContent } from '~/types/toolContent'

export const appwriteContent: ToolContent = {
  overview: `A team building a private photo gallery can keep user accounts, albums and uploads in one backend. Decide early who owns each file and what should happen when an album is deleted. A working upload screen alone tells you little about long-term storage management.

## How Appwrite works

Developers can deploy Appwrite on any infrastructure — local development machines, private servers, VPS providers, or major cloud platforms like AWS, Google Cloud, and DigitalOcean. Official SDKs exist for JavaScript (web and Node.js), Flutter, React Native, Apple (Swift), Android (Kotlin), Unity. Each SDK provides idiomatic access to Appwrite's APIs following platform conventions.

The document-based database supports collections with custom schemas, attribute-level permissions, queries with filtering and sorting, relationships between documents, and real-time subscriptions. The permission system enables fine-grained access control at document and attribute levels. Session management, account verification, and password recovery are built in. Organizations implement authentication without building these systems from scratch.

Developers write functions in Node.js, Python, PHP, Dart, Ruby, Deno, and other runtimes, then deploy them to Appwrite where they execute in response to events or HTTP requests. Functions integrate with other Appwrite services, accessing databases, storage, and authentication.

WebSocket subscriptions provide instant updates when data changes, files upload, or events occur. Chat applications, collaborative editors, live dashboards, and notification systems all benefit from real-time data synchronization without polling or manual refresh. The active community contributes features, reports bugs, creates tutorials, and builds extensions.

Appwrite Cloud provides managed hosting for teams not wanting to manage infrastructure. The cloud service runs the same Appwrite software with automatic updates, scaling, backups, and monitoring. Appwrite abstracts implementation details but not fundamental backend knowledge.

The platform's API coverage, self-hosting flexibility, and active community create sustainable value for developers building modern applications. As concerns about data privacy, vendor lock-in, and cost control grow, Appwrite's open-source approach becomes increasingly attractive to developers and organizations wanting sovereignty over their backend infrastructure.`,
  sources: [
    { label: 'Appwrite website', url: 'https://appwrite.io' },
  ],
}
