import type { ToolContent } from '~/types/toolContent'

export const klaviyoContent: ToolContent = {
  overview: `A customer abandons a cart on a laptop and buys the item on a phone. The key question is whether the later purchase reaches the right profile before the reminder goes out. Inspect the events in order and include an exchange in the same trial.

## How Klaviyo works

Native integrations with Shopify, WooCommerce, BigCommerce, and Magento pull real-time product data, order history, customer attributes, and inventory levels directly into Klaviyo. For e-commerce brands where customer behavior is primarily purchase-driven, this data depth translates directly into more relevant emails and higher revenue per campaign.

For e-commerce brands where marketing ROI must be justified to executives, Klaviyo's revenue attribution is often the deciding factor in platform selection. The visual flow builder supports conditional splits, time delays, and multi-path sequences optimized for e-commerce behavior — for example, sending different follow-ups based on whether a customer added a single item or multiple items to their cart, or whether they are a first-time buyer or repeat customer.

SMS marketing is built natively into Klaviyo rather than offered through third-party integrations. Email and SMS flows can be created in the same visual builder with unified segmentation, consent management, and quiet hours. SMS messages appear alongside emails in customer profiles, giving teams complete visibility into customer communication across channels.

## E-commerce Integrations

The email editor is clean and optimized for e-commerce use cases. Personalization based on purchase behavior and browsing history is straightforward. AI-powered subject line generation, send time optimization, and product recommendations help teams improve campaign performance without extensive A/B testing. Predictive analytics identify customers at risk of churn, likely to purchase again, or likely to respond to specific product recommendations. The AI features are integrated throughout the platform rather than siloed as optional add-ons, making them part of daily workflows.

Mobile apps for iOS and Android are functional and cover core features: campaign performance monitoring, analytics viewing, flow management, and notification alerts. The mobile experience is sufficient for monitoring campaigns and making minor adjustments but not for building complex flows or extensive campaigns. For e-commerce teams having to monitor performance during product launches and flash sales, the mobile apps provide the necessary visibility though not full editing capabilities.

Integrations are focused on e-commerce ecosystems rather than broad business coverage. Native integrations include Shopify, WooCommerce, BigCommerce, Magento, Yotpo, Recharge, Loop Returns, Gorgias, and other e-commerce-specific tools.`,
  sources: [
    { label: 'Klaviyo website', url: 'https://www.klaviyo.com' },
  ],
}
