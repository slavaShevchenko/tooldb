import type { ToolContent } from '~/types/toolContent'

export const customerioContent: ToolContent = {
  overview: `A trial reminder should stop when a customer pays. If a billing update arrives late, an otherwise correct message can look careless. Map the event timing as carefully as the email copy.

## How Customer.io works

Customer.io serves product and marketing teams at SaaS companies wanting event-driven communication that responds to what users actually do rather than scheduled campaigns or demographic segments alone. Customer.io triggers messages based on user actions — signing up, using features, completing milestones, abandoning workflows, or any tracked event.

Customer.io sends emails, push notifications, SMS, in-app messages, and webhooks through single platform, enabling orchestrating cross-channel experiences where non-responsive email recipients receive SMS follow-ups or high-value users receive multiple touchpoints. Customer.io enables personalizing messages with user attributes, behavioral data, dynamic content, and conditional logic.

Teams design customer journeys responding to behavior without coding, enabling complex automation accessible to marketers and product managers. Customer.io processes user events and triggers messages in real-time, enabling immediate responses to user actions rather than batch processing delays.

Customer.io integrates with product analytics, CRMs, data warehouses, and business systems, enabling messaging based on data across the technology stack. User events from any source can trigger relevant communication. The developer-friendly approach, while powerful, might overwhelm non-technical marketers wanting simpler email marketing without behavioral complexity.`,
  sources: [
    { label: 'Customer.io website', url: 'https://customer.io' },
  ],
}
