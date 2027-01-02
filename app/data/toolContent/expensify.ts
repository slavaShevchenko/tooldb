import type { ToolContent } from '~/types/toolContent'

export const expensifyContent: ToolContent = {
  overview: `After a business trip, a hotel bill may contain lodging, meals and a personal purchase. A useful expense record keeps the original receipt visible while separating the amounts that belong to different budgets.

## How Expensify works

SmartScan is the receipt engine and the reason most companies evaluate Expensify first. A receipt can be captured by photographing it in the mobile app, forwarding it to a dedicated Expensify email address, or uploading a batch of images or PDFs from a desktop. Extraction identifies the vendor and amount, detects the currency and applies the exchange rate, and proposes a category based on the merchant and the user's history. Extraction happens asynchronously, so a user can drop twenty receipts into an inbox and come back to a drafted report.

Administrators define which categories are reimbursable, which require a receipt above a given amount, which need documentation such as mileage logs or client names, and what the per-diem rates are. Rules can warn the submitter, flag a report for a manager or prevent submission outright, and multi-stage approval chains route reports by amount, department or project. Because the checks happen at submission rather than after payment, finance teams spend their time on exceptions.

Approved reports can be paid by ACH transfer to a US bank account, by direct deposit through a connected payroll provider, or through a linked account for employees in other countries. Non-US employees without a compatible bank arrangement are typically paid through their local payroll export.

Cards can be physical or virtual, assigned per employee with individual limits, and locked or replaced from the dashboard. The card requires a connected business bank account and underwriting on the company's financial position, so eligibility is not automatic.

Expensify syncs with QuickBooks Online, QuickBooks Desktop, Xero, NetSuite, Sage Intacct and Microsoft Dynamics, exporting coded expenses, receipts and reimbursement journals with a full audit trail of approvals and edits. Expensify Concierge is the company's distinctive support layer, a chat-based assistant available in the app and by email that accepts receipt submissions, answers questions about report status and routes issues to human support. You can forward a receipt to Concierge without opening the app at all.

Bill pay lets a company pay vendors by card, ACH or check from inside the platform, invoicing covers freelancers and small agencies, and Expensify Travel books flights and hotels with the company policy applied so the expense lands in the report with its itinerary attached.

Its reimbursement machinery, currency handling and approval routing are deeper, and it works for companies whose employees pay out of pocket and need repaid, which card-centric platforms handle less well, while its controls at the point of authorisation are weaker.

Extraction accuracy degrades on handwritten, damaged or non-Latin-script documents, and users must still correct mistakes. The Expensify Card is limited by underwriting and by geography, so non-US companies may not be able to use it.

It does not fit organisations whose primary need is card-level spend control at authorisation, large enterprises requiring deep policy configurability and on-premises deployment, or businesses with almost no employee spending.`,
  sources: [
    { label: 'Expensify website', url: 'https://www.expensify.com' },
  ],
}
