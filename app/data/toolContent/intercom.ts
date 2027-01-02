import type { ToolContent } from '~/types/toolContent'

export const intercomContent: ToolContent = {
  overview: `Ask a question covered by a help article and another that requires account access. Check whether the second conversation reaches an agent with the original context. Inspect how the system classifies a customer who disappears after an incomplete answer.

## How Intercom works

Support becomes contextual rather than abstract — agents can see the page, feature, or action the customer was performing when they initiated the conversation. When Fin cannot resolve an inquiry, it hands off to a human agent with full conversation context. For SaaS companies experiencing rapid growth, this variable-cost model is transformative.

Proactive messaging enables companies to initiate conversations with customers based on behavior and attributes rather than waiting for customers to seek help. Targeted messages can welcome new users, announce features, offer help at friction points, or re-engage at-risk customers. Product tours guide users through features with interactive walkthroughs.

Customer inquiries appear in a unified inbox as conversations rather than tickets, with real-time chat as the primary interaction mode. Conversations can be assigned to agents, tagged, and organized through workflows, but the core interaction is conversational rather than transactional.

Articles are organized into collections and searchable through natural language queries. Fin AI uses help center content to resolve customer inquiries, creating a feedback loop where help center quality directly impacts AI resolution rates. Analytics show which articles drive resolutions and which generate support volume, enabling continuous content improvement.

## In-Product Messenger

For product-led companies where support insights drive product roadmap decisions, this analytics depth delivers strategic value beyond operational support. Customer segmentation enables targeted support and proactive messaging based on user attributes, behavior, and lifecycle stage.

Mobile apps for iOS, Android, Mac, and Windows enable agents to manage conversations across devices with offline capability. Integrations cover major SaaS and product tools including Salesforce, HubSpot, Segment, Mixpanel, Amplitude, and product analytics platforms. For product-led companies, the available integrations cover common requirements; for enterprises with legacy systems, the ecosystem is less extensive than Zendesk's.

The API and developer platform enable custom integrations and embedded messenger experiences. Companies can customize the messenger appearance, behavior, and data collection to match their product design. The conversation-first philosophy is less suited for high-volume traditional ticket operations with complex SLAs and escalations — companies with these requirements often find Zendesk more appropriate.`,
  sources: [
    { label: 'Intercom website', url: 'https://www.intercom.com' },
  ],
}
