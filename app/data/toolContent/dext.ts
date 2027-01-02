import type { ToolContent } from '~/types/toolContent'

export const dextContent: ToolContent = {
  overview: `An accounting practice can use incoming documents to prepare transactions for review. The exception queue matters more than a perfect sample invoice. Include credit notes, duplicate uploads and receipts with faint totals when evaluating capture quality.

## How Dext works

Dext Prepare is the product most people mean when they say Dext. Rules can also match on document type, amount range and currency. Because the same suppliers recur month after month, the proportion of documents needing human attention falls steadily after the first few weeks, and the work shifts from data entry to review.

Publication to accounting software is the other half of the workflow. Dext stores documents for a defined retention period, which is long enough to cover statutory record-keeping requirements in its main markets, and the retention length and the legal basis for it should be confirmed against the current service terms for the relevant jurisdiction.

Dext Extract addresses the bank side, connecting to bank and card feeds through open banking and aggregation partners and normalising the transaction data into the same working environment as the captured documents. Dext Precision builds on that with reconciliation tooling and tax return preparation, moving a practice from extracted data to a completed periodic return with an audit trail of what was reviewed and by whom.

Dext Commerce ingests data from platforms such as Shopify and from payment processors such as Stripe and PayPal, breaks settlements into their components and publishes coherent journal entries. For a practice with a meaningful number of online sellers, this product alone can justify the subscription.

## Publish to Accounting

Practice management features are built for the multi-client reality. An accountant works across a portfolio from one dashboard, sees document volume and processing status per client, assigns work to team members and controls permissions. Client-facing access lets a business owner upload documents into their own space without seeing anything belonging to another client, which is a basic requirement for any firm handling competing businesses.

Expensify is bought by a company so its own employees can submit expense reports and get reimbursed, while Dext is bought by an accountant so that documents from many companies can be extracted, coded and published into ledgers.

Dext is not an accounting system, so it must be paired with Xero, QuickBooks, Sage or another ledger, and its value depends on that pairing being clean. Extraction quality degrades on handwritten, damaged, multi-page and non-standard documents, and a practice still needs a review step. Rules require initial configuration effort, and a poorly designed rule set produces confidently wrong coding that is slower to fix than manual entry.

Dext fits accountancy practices and bookkeeping firms processing documents for multiple clients, especially those with e-commerce or high supplier-invoice volume, and in-house finance teams that receive a large number of purchase invoices each month and want them coded and published to the ledger automatically.`,
  sources: [
    { label: 'Dext website', url: 'https://dext.com' },
  ],
}
