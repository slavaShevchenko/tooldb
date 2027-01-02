import type { ToolContent } from '~/types/toolContent'

export const frontContent: ToolContent = {
  overview: `An operations desk handling delivery exceptions may need input from a warehouse before replying. Make one person responsible for the customer response even while several colleagues contribute details.

When a conversation moves between teams, a clear handoff matters more than a read indicator.

## How Front works

For a business whose customers choose the channel rather than the business choosing for them, this consolidation is the operational point: one place to look, one history per person, no message handled in a personal mailbox that the rest of the team cannot see.

Collaboration is what distinguishes Front from a mail client. Teammates comment internally on a conversation, and comments are invisible to the customer, so a support agent can ask a colleague for help, an account manager can loop in a founder on a sensitive message and an engineer can be pulled into a technical thread without the customer seeing the internal discussion. Conversations can be assigned to an individual or to a team, and an assignee owns the response. Drafts can be shared and reviewed before sending, which supports quality control on high-stakes communication. Snoozing defers a conversation until a time or until the customer replies, which is how a team tracks waiting-for-response states without leaving things open.

Targets are set per inbox, per tag, per priority or per customer segment, timers run against conversations, warnings fire before a breach, and breaches escalate and are reported. For a business with contractual support obligations, or one that simply wants to know whether it is responding fast enough, this converts an intuition into a number.

## Analytics and Integrations

Templates and canned responses encode repeated communication, with personalisation tokens and support for rich content and attachments. A knowledge base can be maintained and surfaced to agents, and self-service options including a help centre and chat deflection reduce inbound volume. Artificial intelligence features draft responses based on conversation history and knowledge base content, summarise long threads so an agent picking up a conversation can get context quickly, translate, classify and route.

Integrations determine whether Front fits an existing stack. Customer relationship management connections to Salesforce, HubSpot, Microsoft Dynamics and Pipedrive attach conversation history to account and contact records and sync data both ways, which is what allows a sales or account team to see every communication without leaving the CRM. Support and engineering connections to Jira, Zendesk, Intercom, Linear and GitHub let an agent escalate a conversation into a tracked issue with status sync. E-commerce, payment, scheduling, analytics and communication tools round out the marketplace, and an API plus webhooks support custom integration.

Enterprise agreements are quote-based and add governance, single sign-on, audit logging, data residency options and contractual terms. Artificial intelligence features are newer than those of the leaders in conversational AI and should be evaluated on actual drafts rather than on marketing. Reporting is strong for operations and weaker for financial or capacity modelling.`,
  sources: [
    { label: 'Front website', url: 'https://front.com' },
  ],
}
