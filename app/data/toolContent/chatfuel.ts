import type { ToolContent } from '~/types/toolContent'

export const chatfuelContent: ToolContent = {
  overview: `A salon might answer opening-hours questions automatically but need a person to handle a double booking. Test those paths together. Make sure a customer who changes the subject can leave the booking flow without starting over.

## How Chatfuel works

Cart abandonment automation sends DM or Messenger reminders with product details and direct checkout links. Post-purchase flows request reviews, suggest complementary products, and handle returns. Chatfuel's AI is trained on uploaded product catalogs, FAQs, and knowledge base articles, enabling it to handle customer questions about products, shipping, returns, and policies.

Meta channel coverage includes Facebook Messenger, Instagram DMs, and WhatsApp. Flows designed once can be deployed across all Meta channels with channel-specific adjustments. The visual flow builder enables no-code creation of conversational experiences. Drag-and-drop blocks represent messages, questions, conditions, and actions. Flows can include AI blocks that invoke the product-trained AI for open-ended questions.

Website chat extends Chatfuel beyond Meta channels to the brand's own site. Conversations can flow between website chat and Meta channels — a visitor starting on the website can continue the conversation on Messenger or Instagram DM. For brands wanting unified customer engagement across channels, this cross-channel capability is valuable.

## Shopify Integration

The analytics connect chatbot performance to business outcomes, enabling merchants to measure ROI clearly. The AI learns from knowledge base content and improves over time. Escalation to human agents happens when the AI cannot resolve or when customers request human help. For e-commerce brands drowning in repetitive support questions, this automation frees support teams to handle complex issues.

Sales automation includes product recommendations based on browsing behavior, abandoned cart recovery with personalized messaging, and upsell suggestions during conversations. The AI identifies opportunities to drive additional revenue through conversational commerce. The template library and community are smaller than ManyChat's, providing fewer resources for learning and inspiration. For non-Shopify e-commerce platforms, integrations are less deep.`,
  sources: [
    { label: 'Chatfuel website', url: 'https://chatfuel.com' },
  ],
}
