import type { ToolContent } from '~/types/toolContent'

export const hiverContent: ToolContent = {
  overview: `A finance team might prefer to manage invoice enquiries in Gmail, while support staff need a separate workspace for chat and email. Evaluate the interface each team would actually use.

Use the same request in both demos to compare assigning an owner, adding internal context and reopening a resolved case.

## How Hiver works

Hiver is a Google Workspace add-on and a web application that operates on Gmail. Shared addresses such as support, billing, sales or accounts are connected, and team members see a shared view of every conversation with assignment, status and internal discussion attached. Email continues to live in Gmail and to be sent from Gmail through the connected account, so authentication, deliverability and the customer's view of the sender are unchanged.

A conversation is assigned to a person, and that person owns the response. Unassigned conversations are visible as a queue, so nothing sits unowned. Statuses such as open, pending, resolved and closed give a conversation a lifecycle, so a thread that is waiting on the customer or on an internal answer is distinguishable from one that needs action, and a queue can be measured rather than eyeballed.

Internal collaboration happens through notes on a conversation, visible to the team and invisible to the customer, so an agent can ask a colleague for help, flag a sensitive account or hand over context without forwarding an email and starting a separate thread.

Targets are configured by priority, by group or by channel, timers run against conversations, warnings fire before a breach, and breaches are escalated and reported. For a business with contractual support commitments, or one that simply wants to know whether it answers promptly, this converts an impression into a number that can be managed. Reporting covers response time, first-response time, resolution time, volume by agent and by group, backlog and satisfaction, with the ability to compare periods and teams.

Rules evaluate conditions on an incoming message, including sender domain, recipient address, subject and body content, attachments and time of day, and perform actions such as assigning to a person or group, applying a status or tag, sending an auto-response, adding a note or triggering an escalation. The automation capability is shallower than Front's rules engine and nowhere near a workflow platform, but it covers the routing and acknowledgement patterns a small team actually needs, and it is configured in minutes rather than in a project.

## Shared Gmail Inbox

Voice support allows calls to be handled and logged alongside email conversations. Live chat via a website widget brings on-site conversations into Gmail. Articles can be surfaced to agents while they write a reply, so repeated answers become a link rather than a fresh composition, and repeated links become a signal that an article needs improving.

Artificial intelligence features assist with drafting responses based on conversation history and knowledge base content, summarising long threads so an agent picking up a conversation gains context quickly, translating, and categorising or routing incoming messages. Hiver positions this as assistance to an agent rather than as autonomous resolution, which is the more defensible design for a small team.

Integrations connect the help desk to the rest of the stack. Salesforce, HubSpot and Zoho CRM sync conversation history to account and contact records, so a sales or account team sees every support interaction without leaving the CRM. Jira, Zendesk, Slack, Microsoft Teams, Trello, Asana and Zoho Desk allow escalation into engineering or into a workflow tool with a link back to the conversation.

Chatwoot and FreeScout are open-source and self-hostable, with FreeScout notable as a low-cost self-hosted shared inbox. Enterprise arrangements are quote-based and add governance, single sign-on, audit logging and contractual terms. Because Google Workspace is a prerequisite for the Gmail-native experience, total cost includes the Workspace subscription a company is probably already paying, and buyers should compare per-seat cost against Front and Missive on total rather than on headline price.

The interface is Gmail, so anything Gmail cannot express, Hiver cannot either, and the visual and interaction ceiling is set by Google rather than by the vendor. Analytics are adequate for a small team and insufficient for operational modelling. Adding an extension layer over Gmail introduces occasional friction with other Gmail add-ons, browser extensions and Google's own interface changes, which is an inherent risk in the architecture.`,
  sources: [
    { label: 'Hiver website', url: 'https://hiverhq.com/' },
  ],
}
