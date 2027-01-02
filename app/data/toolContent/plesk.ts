import type { ToolContent } from '~/types/toolContent'

export const pleskContent: ToolContent = {
  overview: `For an agency hosting several clients, make a list of the jobs clients should handle themselves. Try giving one client access to a single site and restoring a backup to a staging address. A control panel still needs someone responsible for the underlying server.

## How Plesk works

A marketing agency can manage client WordPress sites without employing system administrators. Developers can spin up staging environments without DevOps expertise. Staging environments clone production sites for testing changes without affecting live traffic. Bulk updates apply WordPress core, theme, and plugin updates across multiple sites simultaneously with rollback capabilities if issues emerge.

Git integration connects code repositories for automated deployments. Node.js, Python, Ruby, and other runtime support enables diverse application hosting. Backup solutions integrate with cloud storage providers for off-site protection. Scheduled backups run automatically to local or cloud storage with retention policies. Certificate management handles SSL/TLS certificate issuance and renewal through Let's Encrypt integration. Monitoring alerts administrators to resource constraints or service failures before they impact users. For hosting providers managing infrastructure at scale, this automation enables serving more customers with fewer operational staff.

Resource quotas prevent individual sites from consuming disproportionate server capacity. White-label branding presents the control panel under provider branding rather than Plesk branding.`,
  sources: [
    { label: 'Plesk website', url: 'https://plesk.com' },
  ],
}
