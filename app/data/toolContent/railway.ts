import type { ToolContent } from '~/types/toolContent'

export const railwayContent: ToolContent = {
  overview: `A small web app may need a public server, a worker and a database. Map which process owns each task before deploying. When a release fails halfway through, an older worker may still be reading jobs written by the newer web server.

## How Railway works

Railway addresses the gap between low-level cloud providers requiring DevOps expertise and legacy PaaS platforms lacking modern features — providing infrastructure that feels magical while remaining enough for production applications. Connect GitHub repositories to Railway projects, and every push automatically triggers builds and deployments. Railway detects frameworks through buildpacks or executes Dockerfiles for custom configurations. Developers focus on code while Railway handles the path from repository to running application.

Railway represents projects as visual graphs showing services, databases, and their connections. The visual approach contrasts with text-based configuration files that obscure relationships. Click a button and it's running with connection strings automatically injected into your application. Same for MySQL, Redis, MongoDB, and other datastores. No installing database software, configuring users, setting up networking, or managing backups — Railway handles everything.

Invite team members to projects with granular permissions controlling who can deploy, manage databases, or modify settings. Multiple developers work on the same project without stepping on each other's toes. Railway provisions Let's Encrypt certificates for custom domains without manual configuration. Subdomain generation for preview deployments enables testing changes before production promotion.

Railway provides secure storage for environment variables, secrets, and API keys. Variables scope to specific environments (development, staging, production) preventing accidental production deployments with development configurations. Railway collects application logs, performance metrics, and deployment history in unified interfaces. Teams troubleshoot issues without configuring separate monitoring tools or parsing distributed logs. Alerts notify about deployment failures, resource exhaustion, or application errors.

Platform dependency means applications run on Railway's infrastructure. Teams prioritizing maximum portability should minimize Railway-specific integrations.`,
  sources: [
    { label: 'Railway website', url: 'https://railway.com/' },
  ],
}
