import type { ToolContent } from '~/types/toolContent'

export const zohoBooksContent: ToolContent = {
  overview: `A service business may pay a supplier before rebilling the client. Link the expense to the correct job and decide whether the customer should see a breakdown or one amount.

Country editions can differ. Have the person doing the bookkeeping review a sample invoice and export.

## How Zoho Books works

Transactions post to a configurable chart of accounts, bank and card accounts connect to feeds that import transactions automatically, and a reconciliation view matches those imports against statements. Journals can be entered manually, recurring journals can be scheduled, and multi-currency transactions are supported with exchange rates applied per transaction and unrealized gain and loss handling at period end. Fixed asset tracking with depreciation schedules is included, which is a feature many small-business tools omit. Reporting covers profit and loss, balance sheet, cash flow, trial balance, general ledger, receivable and payable ageing, tax summaries, budgets against actuals, and custom reports built by dragging dimensions onto a layout.

The UK edition supports Making Tax Digital for VAT with direct submission to HMRC. The US edition manages sales tax rates by jurisdiction, applies them to invoices and produces filing summaries.

Zoho Books creates estimates that convert to invoices, sales orders for fulfillment flows, retainer invoices for advance payments, recurring invoices on any interval, and deposit or partial payment handling. Templates are customizable with branding and per-customer layouts, and a client portal gives each customer a login to view their own invoices and statements. Payment reminders automate chasing, late fees can be applied by rule, credit notes and refunds are handled natively, and documents can be emailed or shared as links. Payments can be accepted through gateways including Stripe, PayPal and Square as well as Zoho's own payments product, so the gateway fee is separate from the subscription.

Bills are entered or captured from supplier emails, matched against purchase orders and scheduled for payment runs. Vendor credits, expense reports with receipt attachments, employee reimbursements and multi-level approval workflows are supported, with routing configurable by amount, category or user. Zoho Expense integrates for detailed travel and expense management where the built-in features fall short.

Automation and extensibility distinguish Zoho Books from tools in the same price band. Workflow rules trigger actions on conditions, such as emailing an invoice when it is marked sent or creating a task when a payment is late. Custom fields and modules can be added to most records. The API and webhooks let external systems read and write accounting data, and Deluge, Zoho's scripting language, allows logic no rule builder covers. Zoho Creator can extend Books with bespoke applications sharing the same data, so a small business can automate its own edge cases without buying an enterprise system.

Books shares contacts, items and invoices with Zoho CRM so a sales pipeline and a ledger stay in sync, alongside Zoho Inventory for stock control, Zoho Subscriptions for recurring billing, Zoho Commerce for storefronts, Zoho Analytics for reporting across sources, Zoho Desk for support and Zoho Practice for accounting firms managing client books.

Inventory inside Books handles items, prices and stock counts, but batch tracking, multi-warehouse and serialization require Zoho Inventory, adding cost and a second product to learn. There is no native US payroll, so payroll means an integration. Multi-entity consolidation is limited compared with mid-market systems. US sales tax automation is less complete than a dedicated tax engine, so high-volume sellers across many states still need extra tooling. Exports exist, but migrating to another platform is a manual project.

If your accountant lives in QuickBooks and your integrations are already built for it, switching saves little.`,
  sources: [
    { label: 'Zoho Books website', url: 'https://www.zoho.com/books/' },
  ],
}
