import type { ToolContent } from '~/types/toolContent'

export const instantlyContent: ToolContent = {
  overview: `The difficult part of adding a second mailbox is keeping a coherent conversation. Use internal test addresses to check who owns each reply, how a contact is excluded from a second campaign and where an opt-out appears.

## How Instantly works

The warmup process includes automatic replies, marking messages as important, moving emails from spam to inbox, and other engagement signals that email providers use to assess sender legitimacy. Built-in tools help you identify and resolve deliverability issues, including authentication verification for SPF, DKIM, and DMARC records, blacklist monitoring, and spam trap detection. The platform's deliverability dashboard provides real-time visibility into the health of your email infrastructure, helping you maintain optimal sending conditions across all accounts.

You can create multi-step email sequences with personalized merge fields, conditional content, time delays, and A/B testing functionality. Instantly includes built-in lead storage where you can upload prospect lists, segment contacts based on custom criteria, and track engagement across multiple campaigns.

The platform's analytics and reporting provide clear insights into cold email performance and campaign effectiveness. Custom reports let you measure the specific metrics that matter most to your business, while dashboards provide at-a-glance visibility into overall campaign health and performance trends.

Integration with data providers like Apollo.io, Hunter.io, and LinkedIn Sales Navigator lets you build prospect lists and immediately launch campaigns without manual data transfer. White-label capabilities allow agencies to brand the platform with their own logo and colors when working with clients.

The platform's user interface prioritizes simplicity and efficiency. Campaign creation follows a straightforward workflow from list upload through sequence building to launch, with helpful guidance at each step.`,
  sources: [
    { label: 'Instantly website', url: 'https://instantly.ai' },
  ],
}
