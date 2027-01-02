import type { ToolContent } from '~/types/toolContent'

export const mailchimpContent: ToolContent = {
  overview: `A shop with customers in two cities might build two separate audiences or use one audience with location tags. Add someone who shops in both cities and changes their email preferences. Check for duplicate sends and inspect how that person counts toward the bill.

## How Mailchimp works

Brand kit management lets teams save colors, fonts, and logos once and apply them consistently across every email, maintaining visual identity without manual effort. Landing pages, social media posting, postcards (physical mail), CRM, and a basic website builder all live within Mailchimp. Consolidation — teams can manage multiple marketing channels.

Common automations include welcome sequences, abandoned cart reminders, post-purchase follow-ups, and re-engagement campaigns. The visual builder lacks the conditional splits, goal tracking, and multi-path sequences that make ActiveCampaign for complex customer journeys. E-commerce integrations cover the major platforms: Shopify, WooCommerce, BigCommerce, and Magento. Product recommendations, abandoned cart emails, and post-purchase sequences are supported through native integrations. Klaviyo has pulled ahead in e-commerce specialization, offering deeper purchase-behavior segmentation, revenue attribution, and product-recommendation algorithms that Mailchimp does not match.

The mobile apps for iOS and Android are functional and cover core features: campaign creation, analytics viewing, audience management, and notification monitoring. The mobile experience is sufficient for monitoring campaigns and making minor edits but not for building complex automations or extensive campaigns.

Native integrations include Salesforce, HubSpot, Shopify, WooCommerce, WordPress, Google Analytics, Facebook, Instagram, and Zapier for everything else.`,
  sources: [
    { label: 'Mailchimp website', url: 'https://mailchimp.com' },
  ],
}
