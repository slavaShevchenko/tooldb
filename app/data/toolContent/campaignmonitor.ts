import type { ToolContent } from '~/types/toolContent'

export const campaignMonitorContent: ToolContent = {
  overview: `An agency needs to keep client lists apart while reusing design work. Start with two sample brands and a shared newsletter layout. Ask a second editor to swap the sender, footer and links. Watch for details that carry over from the previous client.

## How Campaign Monitor works

The drag-and-drop builder provides complete control over layout, typography, colors, and imagery while automatically. The design capabilities extend beyond basic email creation to include advanced features that typically require developer assistance. You can add custom fonts, create interactive elements, implement CSS animations, and design emails with complex layouts that would be difficult to achieve with simpler builders. Campaign Monitor supports dynamic content blocks that change based on recipient data, enabling personalized experiences without creating separate versions for each segment.

Geographic reports show where your subscribers are located, helping you optimize send times and localize content. You can create segments based on subscriber data, engagement history, purchase behavior, and custom attributes. Dynamic content lets you show different versions of emails to different segments within a single campaign, reducing the number of campaigns you need to create and maintain.

The visual automation builder lets you create customer journeys triggered by specific actions like signing up for a list, making a purchase, visiting a webpage, or engaging with previous emails. Campaign Monitor's brand kit lets you upload your logo, define your color palette, specify your fonts, and create design guidelines that automatically apply to all emails created within your account.

Campaign Monitor's integration capabilities connect the platform with the tools that marketers already use. The platform integrates with popular e-commerce platforms like Shopify, WooCommerce, and Magento to sync customer data and enable targeted campaigns based on purchase history. Social media integrations let you grow your email list through social channels and share email content on social platforms.

Campaign Monitor provides tools for managing bounces, handling spam complaints, and maintaining clean contact lists. Authentication support for SPF, DKIM, and DMARC helps verify sender identity and improve inbox placement. Campaign Monitor's collaboration features make it easy for teams to work together on email campaigns efficiently. Multiple team members can work on campaigns simultaneously, with version control. Approval workflows allow managers to review and approve campaigns before they're sent, maintaining quality control and brand consistency.`,
  sources: [
    { label: 'Campaign Monitor website', url: 'https://www.campaignmonitor.com' },
  ],
}
