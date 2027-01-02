import type { ToolContent } from '~/types/toolContent'

export const liveagentContent: ToolContent = {
  overview: `A customer may begin in chat, send a photograph by email and wait until the next day for an answer. One assigned case helps the next shift see which evidence has already arrived.

Set a process for identifying related messages without combining separate customers' information.

## How LiveAgent works

Tickets carry a subject, requester, channel of origin, department, status, priority, tags, assigned agent, custom fields, an internal thread of agent notes invisible to the customer, and a full history. Automation rules route tickets by conditions such as sender domain, subject keywords, department or time of day; tag them; escalate them when a deadline approaches; and trigger notifications. Service level agreements define first-response and resolution targets per priority and per department, with breach warnings and escalation, which is what turns support from a reactive activity into a managed one with numbers attached. Time tracking records how long agents spend on tickets, which supports both capacity planning and, for agencies and managed service providers, billing.

Built-in voice over IP calling means a business can take and make customer calls through the same interface as email and chat, with automatic call distribution, interactive voice response menus, call recording, voicemail that becomes a ticket, call transfer, conferencing and reporting. A company that would otherwise buy a separate phone system, or run a physical desk phone alongside its help desk, gets one system instead.

The knowledge base and customer portal handle self-service. A knowledge base publishes articles organised into categories with search, versioning and multilingual support, and it can be public or restricted. A customer portal lets customers raise tickets, view their history and track status without emailing, and forums allow community-based support where customers answer each other.

## Chat and Call Center

Rules and triggers cover routing, tagging, escalation, responses and data updates. Native mobile applications for iOS and Android allow agents to respond away from a desk.

Front is a collaborative shared inbox for customer communication with strong internal collaboration and automation, positioned more as customer relationship management than ticketing. Jira Service Management serves internal IT service management as well as external support and is the natural choice for a technology company already on Atlassian. Chatwoot and FreeScout are open-source and self-hostable alternatives for teams that want ownership. LiveAgent's position is: very broad help desk functionality including chat and a real call centre, at a price below the enterprise leaders, with an interface that shows its age.

Reporting and analytics are functional but not business-intelligence grade, and an organisation needing deep operational modelling may export data elsewhere.`,
  sources: [
    { label: 'LiveAgent website', url: 'https://www.liveagent.com' },
  ],
}
