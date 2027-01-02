import type { ToolContent } from '~/types/toolContent'

export const postmarkContent: ToolContent = {
  overview: `A team moving invoice notifications from an existing mail server can start by mapping each email type to its trigger. Compare how easily developers can trace a missing message through the SMTP and API routes. A quick configuration change may leave less context for later troubleshooting.

## How Postmark works

When Gmail, Outlook, and other providers evaluate Postmark's IPs, they see only legitimate transactional email patterns. When a user requests a password reset, they need the email immediately — not minutes later. When delivery issues occur, developers can examine the exact email sent, see delivery attempts, review bounce reasons, and understand what happened.

The support team consists of knowledgeable humans who respond quickly with thoughtful, helpful answers rather than canned responses. Applications receive immediate notifications about delivery events — sent, delivered, opened, clicked, bounced, complained. Webhooks push these events to applications for real-time processing, enabling responsive handling of delivery issues or user engagement tracking.

Postmark stores templates with variables and layouts (reusable header/footer components), enabling sending personalized emails while maintaining design consistency. Template management includes preview tools showing rendered emails across different email clients. Applications create separate streams for different transactional email categories — user notifications, marketing communications (if allowed), system alerts. Each stream maintains separate statistics, suppression lists, and configurations.

Applications can create multiple servers for different products, environments (development, staging, production), or customer segments. Each server maintains separate statistics, templates, and sending domains while billing consolidates at the account level. Postmark receives emails sent to your domains, parses content and attachments, and forwards data through webhooks.

Postmark automatically processes bounces, maintains suppression lists preventing sending to problematic addresses, and handles spam complaints appropriately. Postmark guides customers through proper DNS configuration, validates setup, and monitors authentication status. Proper authentication improves inbox placement and prevents emails from being marked as spam.

As part of ActiveCampaign's marketing automation platform, Postmark benefits from enterprise resources while maintaining its specialized focus. Organizations needing both transactional and marketing email through one platform must use Postmark alongside marketing-focused services.`,
  sources: [
    { label: 'Postmark website', url: 'https://postmarkapp.com' },
  ],
}
