import type { ToolContent } from '~/types/toolContent'

export const crispContent: ToolContent = {
  overview: `A shopper can start a conversation before signing in and return later with an order question. A support agent needs a way to connect the two conversations while confirming identity before sharing order details.

Decide when an automated response should hand the conversation to a person.

## How Crisp works

A single JavaScript snippet on a website provides live chat with a customisable widget, and behind it sits a shared inbox, a chatbot builder, a knowledge base, email campaigns, a lightweight CRM, and connections to messaging channels including WhatsApp, Facebook Messenger, Instagram, SMS, Telegram, LINE and WeChat, plus email. For a small team this consolidation matters: one vendor, one script, one bill, one place where every conversation lives, rather than four subscriptions stitched together with forwarding rules.

The widget supports proactive invitations based on visitor behaviour, offline message collection with email capture when nobody is available, typing indicators, read receipts, file and image sharing, emoji reactions, quick replies and canned responses for common questions, chat transfer between agents, internal notes on a conversation that the customer cannot see, and assignment so a specific person owns a thread. For a small team the practical value is that a conversation with a website visitor is captured, attributed and searchable rather than happening in a browser tab and disappearing.

The shared inbox, or Magic Inbox, unifies all channels into one queue. A message arriving by WhatsApp, an email to a support address, a Messenger conversation and a website chat all appear in the same place with the same assignment, status and collaboration features. Conversations carry the customer's history across channels, so context is not lost when someone switches from chat to email.

Flows consist of triggers, conditions, actions and messages: qualify a visitor, answer common questions from the knowledge base, collect an email address outside working hours, route to the right team based on the topic, hand over to a human when the conversation requires it, or execute an action such as looking up an order through an API.

## Chatbot and Knowledge Base

The knowledge base, called MagicMap, publishes help documentation on a custom domain with search, categories, article versioning and multilingual support. It serves two purposes: deflecting tickets through self-service, and feeding the chatbot with answers.

Email campaigns allow sending broadcasts and segmented messages to contacts, which for a small business replaces a basic email marketing subscription. The CRM layer stores contacts with attributes, conversation history, tags and segments, sufficient for support and light sales use though not a substitute for a real CRM in a company with a sales process.

Plugins and integrations extend the platform: a marketplace covers CRM systems, payment tools, translation, analytics, e-commerce platforms including Shopify and WooCommerce, project management and internal notification tools, plus webhooks and a documented API for custom integration.

Drift and its successors focus on conversational marketing and sales rather than support. Reporting is adequate for a small team and insufficient for a support operation that needs to model capacity and cost. The CRM is light and should not be mistaken for a sales system. Bot building, while capable, has a lower ceiling than dedicated conversation design platforms. The plugin ecosystem is smaller than the leaders'.`,
  sources: [
    { label: 'Crisp website', url: 'https://crisp.chat/en/' },
  ],
}
