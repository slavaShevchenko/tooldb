import type { ToolContent } from '~/types/toolContent'

export const matomoContent: ToolContent = {
  overview: `An organization choosing between deployments should identify who handles upgrades, backups and data retention. Running your own installation gives the team more operating decisions to make. A managed service can be a better fit when nobody owns routine database maintenance.

## How Matomo works

Self-hosted Matomo runs on your servers, meaning analytics data stays within your infrastructure. No data transmits to third-party servers, no sharing with advertising networks, and no Google accessing your traffic data. Matomo includes IP anonymization, data retention controls, consent management, do-not-track respect, and privacy-focused features by default.

The cloud option serves teams not wanting to manage infrastructure. Matomo Cloud provides hosted analytics with automatic updates, scaling, and maintenance. Community and official plugins add features like A/B testing, SEO analysis, CRM integration, and specialized reports.

Organizations with multiple properties maintain unified analytics infrastructure. High-traffic sites need proper Matomo configuration, database optimization, and potentially archiving strategies. Without technical expertise, self-hosted Matomo may perform poorly under heavy loads. The platform's open-source nature, self-hosting capability, and privacy-first design provide compelling alternatives to Google Analytics for organizations valuing data sovereignty.`,
  sources: [
    { label: 'Matomo website', url: 'https://matomo.org' },
  ],
}
