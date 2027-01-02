import type { ToolContent } from '~/types/toolContent'

export const quickbooksContent: ToolContent = {
  overview: `QuickBooks Online earns its keep when the question changes from “Did I send that invoice?” to “Why does the balance in my account disagree with the money customers say they paid?” It keeps invoices, customer payments, supplier bills and bank activity in one accounting file. The relationship between those records is the reason to consider moving beyond a folder of receipts and a spreadsheet.

## From a customer invoice to the bank

Imagine a small design studio that bills for an initial concept and a second round of artwork. The project manager needs to know which work the customer approved. The bookkeeper needs to know which invoices remain outstanding. The owner wants to see how much cash actually reached the bank. Those are three views of the same job, and an invoice on its own answers only part of the question.

Suppose a customer pays two invoices in one transfer. You want both invoices marked paid and just one deposit in the bank register. Entering the deposit as a new sale would count the revenue twice.

That small example makes a useful trial for anyone moving from a spreadsheet. Include a processor fee and ask your bookkeeper to trace the deposit back to both invoices. If you only need to send a PDF and never reconcile payments, a simpler invoicing tool may be enough.

Intuit documents a particular workflow for payments that arrive at the bank in a batch. Payments can wait in Undeposited Funds until you combine them into a deposit that matches the bank statement. This matters for a shop that takes several payments at the counter but sees one amount on its statement the following morning.

## What the owner and bookkeeper should agree on

A bank feed can bring transactions into view. It still takes a decision to distinguish a supplier payment from a transfer between the company’s own accounts. A merchant name alone might cover office supplies, something purchased for a client and a personal item that needs review. Ask the person keeping the books which transactions they want you to explain before establishing rules for recurring items.

For a first month, pick a period you already understand. Compare the outstanding invoices by customer, the supplier balances and the closing bank balance with the old records. A correct total can hide a payment assigned to the wrong invoice. Leave a note beside each discrepancy so the next person can follow the decision.

## Choosing a subscription

QuickBooks is a family of products. This overview concerns the online accounting service. Check the edition sold in your country, especially if you need payroll, inventory, project costs or a particular local bank connection. A US product page may describe a different bundle from the one available to your business.

Take the reports you already send to your accountant to the trial. Have them open a transaction behind a figure and export the records they would need at year end. If they can use the same file without asking you to email a new spreadsheet every Friday, that change alone may justify the subscription.`,
  sources: [
    { label: 'QuickBooks website', url: 'https://quickbooks.intuit.com/online/' },
    { label: 'Recording bank deposits in QuickBooks Online', url: 'https://quickbooks.intuit.com/learn-support/en-global/help-article/bank-deposits/record-make-bank-deposits-quickbooks-online/L2BBZOPdr_ROW_en' },
  ],
}
