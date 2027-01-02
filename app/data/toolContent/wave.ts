import type { ToolContent } from '~/types/toolContent'

export const waveContent: ToolContent = {
  overview: `A freelancer sending a deposit request and a final invoice needs to see which part of the job is still unpaid. Try recording both payments and checking the customer balance after each one.

Payment services and payroll availability depend on where the business operates.

## How Wave works

The accounting core is genuine double-entry bookkeeping rather than a simple income and expense tracker. Every transaction posts to a chart of accounts, which can use a standard template or a customized set, and the ledger produces a balance sheet, an income statement, a statement of cash flow and a general ledger report. Bank and card accounts connect to import transactions automatically, and those transactions can be matched against invoices and bills or categorized with rules that learn from repeated patterns. Reconciliation confirms the ledger against a bank statement, the step an accountant expects to be done before filing a return. Multi-currency is supported with automatic exchange rate handling, so a freelancer billing a client in euros can keep books in dollars.

Wave offers customizable invoice templates with a logo and brand colors, estimates that convert into invoices, recurring invoices on any schedule, deposits and partial payments, automatic payment reminders to chase overdue invoices, and the ability to accept payment directly from the invoice through a card or bank transfer. Payment links allow a business to collect money without a website, and receipts can be issued alongside invoices.

Bank imports capture spending automatically, the mobile app photographs receipts and attaches them to transactions, and expenses are categorized for deduction purposes at tax time. Employee and contractor reimbursement can be tracked, and in some markets Wave has offered business banking features and a payment card tied to the account so spending flows into the books directly.

In the United States it runs pay cycles, calculates and files federal and state payroll taxes, supports direct deposit, handles year-end tax forms, and offers full-service filing in all fifty states with self-service options in a smaller number.

Project accounting exists but lacks the depth of profitability reporting found in mid-market software. Multi-entity consolidation, inter-company transactions and audit-grade access controls are absent. The integration marketplace is much smaller than QuickBooks or Xero, and third-party accountants are less likely to know the product.

Wave fits a solo freelancer or a business with one or two people that needs correct books, professional invoices and a way to get paid, especially in the United States or Canada where payroll is available. It fits new businesses testing whether they will survive, contractors who want their records ready for an accountant in April, and anyone for whom a monthly software fee is a real cost. It does not fit businesses holding inventory, companies with several employees in multiple countries, organizations needing multi-entity reporting, established firms whose accountants require QuickBooks or Xero files, or anyone who needs deep project profitability analysis.

For the period when the business is one person and a laptop, Wave removes the software subscription entirely, and its fees only appear when the business is getting paid, which is a rational trade for the segment it was designed for.`,
  sources: [
    { label: 'Wave website', url: 'https://www.waveapps.com' },
  ],
}
