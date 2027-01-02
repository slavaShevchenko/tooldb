import type { ToolContent } from '~/types/toolContent'

export const rampContent: ToolContent = {
  overview: `A software subscription may appear first as a card charge and again as a vendor invoice. Have the buyer and bookkeeper agree on a single record for the purchase so it is easier to spot a duplicate payment request.

## How Ramp works

Ramp's own contribution is the software layer sitting on top of that banking relationship: the controls, the approvals, the accounting sync and the analytics.

Virtual cards can be issued in seconds for a specific vendor, a specific amount or a specific time window, which makes them practical for one-off purchases, contractor access and trial signups that would otherwise be charged to a founder's personal card. Limits are set per card, per team and per category, and a card can be locked, adjusted or destroyed from the dashboard or the mobile app by whoever holds the right permission. Because every card is tied to a named employee and a cost centre, attribution is automatic rather than reconstructed later.

Policy enforcement is the feature that separates Ramp from a plain card programme. Administrators write rules covering merchant category, merchant name, single-transaction amount, aggregate spend per period and geographic restrictions. Rules can warn, require approval before the transaction settles, or decline outright at authorisation. A rule that blocks purchases above a threshold outside an approved vendor list is enforced by the card network rather than by a spreadsheet review, which is what stops shadow IT spend accumulating in the first place.

Ramp requests receipts by email, SMS or in-app notification after a transaction, and you can photograph one or forward it to a dedicated Ramp address. Extraction reads the merchant, date and line items and proposes a match to the card transaction. Because Ramp sees line-item detail on many software invoices, it can attach the actual invoice rather than a photograph of a card slip.

## Bill Pay and Procurement

Ramp integrates with QuickBooks Online, Xero, NetSuite, Sage Intacct and several other systems, mapping cards to accounts, cost centres to classes and vendors to payables. Transactions post with their receipt and their policy metadata attached, which turns reconciliation into an exception-handling exercise. Ramp also provides a full audit trail of who approved what and when, which is what external accountants and auditors ask for first.

Vendors who do not accept cards can be paid by ACH, wire or check, and Ramp can issue a virtual card to a vendor who would accept one, converting an accounts payable item into a rewards-earning transaction. Approval workflows, purchase orders, vendor management and Ramp Travel all sit in the same interface, so procurement requests and itineraries land in the ledger rather than in email threads.

Ramp requires a US business entity and a US bank account for the core card product, which excludes most non-US companies. There is a minimum cash balance requirement, and underwriting is based on the company's financial position, so very early-stage businesses and those with thin margins may not qualify or may receive small limits. There is no consumer card and no personal use. Lending is not the core product, and companies needing a term loan or revolving credit line will look elsewhere. Receipt extraction still needs correction on unusual documents, and the savings recommendations depend on having enough comparable data, so they are weaker for businesses with unusual spend profiles.

Ramp fits United States companies from roughly ten employees upward that spend heavily on software, cloud, advertising and travel and want those purchases controlled at authorisation with clean accounting sync. It does not fit non-US businesses, companies without a meaningful cash balance, organisations that need branch banking or credit facilities, and businesses whose main problem is reimbursing employees in many countries rather than controlling card spend.`,
  sources: [
    { label: 'Ramp website', url: 'https://ramp.com' },
  ],
}
