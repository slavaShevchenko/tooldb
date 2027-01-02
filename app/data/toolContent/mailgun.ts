import type { ToolContent } from '~/types/toolContent'

export const mailgunContent: ToolContent = {
  overview: `For an order confirmation, store the application’s order ID alongside the email provider’s message reference. That gives support a starting point when a receipt goes missing. A successful submission to the API still leaves several steps before the customer reads the email.

## How Mailgun works

The platform's developer-focused approach and deliverability expertise make it the choice for organizations where email delivery reliability directly impacts business operations. Mailgun provides RESTful APIs with SDKs for Python, Node.js, Ruby, PHP, Java, Go, and other languages. Developers send emails through simple API calls rather than managing SMTP servers, authentication, or delivery infrastructure.

Mailgun's validation service checks email addresses for syntax errors, disposable email providers, known spam traps, and deliverability issues before sending. Applications send password resets, welcome emails, order confirmations, shipping notifications, and other transactional messages through Mailgun. Mailgun's infrastructure handles the volume, timing, and deliverability requirements that transactional emails demand.

Organizations send newsletters, product announcements, marketing campaigns, and bulk notifications through Mailgun. The platform handles list management, unsubscribe processing, bounce handling, and delivery optimization for large-scale email sends. Mailgun tracks every email event — delivery, opens, clicks, bounces, complaints, and unsubscribes. Webhooks push events to applications for real-time processing.

## Email Sending API

Applications and email clients connect through SMTP for sending emails without API integration. Mailgun receives emails sent to your domain, parses content and attachments, and forwards data to your application through webhooks. Mailgun stores email templates with variables, enabling sending personalized emails without rebuilding HTML for each send.

As part of Sinch's communication platform portfolio, Mailgun benefits from enterprise infrastructure, financial stability, and integration with other communication channels (SMS, voice).`,
  sources: [
    { label: 'Mailgun website', url: 'https://mailgun.com' },
  ],
}
