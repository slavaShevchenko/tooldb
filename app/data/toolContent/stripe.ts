import type { ToolContent } from '~/types/toolContent'

export const stripeContent: ToolContent = {
  overview: `For a subscription app, the invoice, the payment and the customer's access can change at different times. Model a failed renewal followed by a successful retry before deciding what the app should show.

Stripe sells several products with different scopes. Document the exact services used by the integration.

## How Stripe works

Payment Intents model the lifecycle of a transaction, separating authorization from confirmation and capturing the state transitions that card networks and regional schemes actually require. Adaptive acceptance and network-level retry logic lift authorization rates. Stripe Billing turns those primitives into a subscription and invoicing system. Revenue recovery handles failed payments through smart retries and customer-facing card update flows.

Connect is the product for platforms and marketplaces. It lets a business onboard other businesses or individuals as sellers, choose between Standard, Express and Custom account types depending on how much of the flow it wants to own, split payments between the platform and its sellers at charge time, schedule payouts, and handle identity verification and the tax reporting that payouts to third parties require.

Rules block, review or allow payments based on attributes, Three-D Secure and Strong Customer Authentication are handled in the integration layer, and a dispute workflow manages chargeback evidence.

Atlas incorporates a company in Delaware with a tax identification number and bank account for a fixed fee. Issuing creates physical or virtual cards, Treasury offers banking primitives for platforms, Capital lends against future card volume, Identity verifies documents, Financial Connections reads bank data, Tax calculates rates where you are registered, Sigma and Data Pipeline give SQL access to Stripe data, and Climate allocates revenue to carbon removal.

Square leads with hardware and vertical software for physical small businesses and publishes flat rates that need no negotiation.

You remain the merchant of record, so sales tax registration, filing and remittance stay with you even if Stripe Tax does the calculation. Account risk management is automated and can produce sudden holds, reserves or terminations that are difficult to appeal, which is a genuine business-continuity risk for companies dependent on a single processor. Support for smaller accounts is limited compared with the dedicated engineering support larger accounts receive. The product range is wide enough that teams often pay for overlapping products, and consolidating reporting across them takes work.

Stripe fits software companies, marketplaces, subscription businesses and any team that wants programmatic control over payments and expects to grow into more of the platform.`,
  sources: [
    { label: 'Stripe website', url: 'https://docs.stripe.com/billing' },
  ],
}
