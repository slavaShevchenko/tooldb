import type { ToolContent } from '~/types/toolContent'

export const slackconnectContent: ToolContent = {
  overview: `A design agency can bring a client into a shared project channel while keeping internal planning separate. Decide where to put draft budgets and private feedback before inviting anyone. A shared channel saves email forwarding, but the team must be clear about who can see each update.

## How Slack Connect works

Slack Connect extends Slack's internal collaboration capabilities beyond organizational boundaries, enabling secure communication with external partners, clients, vendors, agencies, and other stakeholders. Rather than relying on email chains, separate messaging tools, or insecure communication channels for external collaboration, Slack Connect provides the same channel-based experience teams use internally — but shared across organizations.

Organizations create channels shared between their Slack workspace and external organizations' workspaces. All participants experience the same Slack interface they use internally — channels, threads, file sharing, huddles, and integrations. Organizations configure permissions preventing external users from viewing private channels, accessing sensitive data, or sharing certain file types.

The email replacement value addresses a fundamental business pain point. Traditional external communication happens through email — lengthy chains with delayed responses, lost context, and attachment management challenges. Slack Connect replaces these email chains with real-time channel conversations where all stakeholders participate simultaneously.

Agencies, consultants, and service providers maintain ongoing channels with clients, replacing weekly status emails and scheduled calls with continuous collaboration. Vendor management becomes more efficient through shared channels. Procurement teams, IT departments, and operations teams maintain channels with key vendors for issue resolution, order management, and relationship coordination. Problems resolve faster through real-time communication rather than email ticket systems.

## Shared Channels

Joint ventures, partnerships, and multi-organization initiatives create shared channels where all stakeholders communicate through unified interface. Project documentation, decisions, and discussions remain accessible to authorized participants across organizations. Organizations maintain retention policies, legal holds, and eDiscovery capabilities across shared channels. Data Loss Prevention (DLP) rules prevent sensitive information from leaving organizational boundaries through shared channels.

Organizations maintain governance over external collaboration while enabling business agility. Documents share in shared channels with appropriate permissions — external parties see only files shared in those specific channels, not entire organization file repositories. Version control, comments, and collaboration features work across organizational boundaries.

External participants join audio conversations in shared channels just like internal colleagues. Quick discussions happen without scheduling formal meetings or sharing video conferencing links. Channel proliferation can occur with extensive external collaboration. Organizations working with many external parties accumulate numerous shared channels, potentially creating confusion about which channel serves which relationship.`,
  sources: [
    { label: 'Slack Connect website', url: 'https://slack.com/connect' },
  ],
}
