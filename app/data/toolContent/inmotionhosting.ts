import type { ToolContent } from '~/types/toolContent'

export const inmotionHostingContent: ToolContent = {
  overview: `A growing site might need more processing capacity or simply a better cache. Take a week of traffic and resource measurements to the provider. Ask what happens during the busiest hour and how an upgrade would affect the domain and email service.

## How InMotion Hosting works

When customers contact support, they reach trained technicians capable of diagnosing and resolving server-level issues rather than reading scripts from knowledge bases. Support engineers can access server configurations, review logs, restart services, and implement fixes immediately rather than collecting information for backend teams to address hours later.

The cPanel control panel provides familiar interfaces for managing websites, databases, email, and files. BoldGrid website builder offers WordPress-based site creation for users without design or development experience.

VPS hosting addresses growing sites requiring dedicated resources and root access. Choice between managed and unmanaged options accommodates different technical capabilities — managed VPS includes system administration while unmanaged provides full root control for developers. Cloud VPS options provide horizontal scaling across multiple servers for high-availability requirements. For applications outgrowing shared hosting limitations, VPS provides performance and customization capabilities without dedicated server costs.

Dedicated servers serve high-traffic sites and resource-intensive applications requiring complete hardware control. WordPress hosting optimizes the platform specifically for WordPress sites rather than generic hosting running WordPress among other applications. Server configurations prioritize WordPress performance through object caching, PHP optimization, and database tuning. Staging environments enable testing changes before applying to production sites.

Migration services transfer existing email accounts from other providers without data loss. Migration specialists handle DNS changes, file transfers, database imports, and email account creation. For customers trapped with underperforming hosts due to migration concerns, this service enables switching without technical risk.`,
  sources: [
    { label: 'InMotion Hosting website', url: 'https://www.inmotionhosting.com' },
  ],
}
