import type { ToolContent } from '~/types/toolContent'

export const xeroContent: ToolContent = {
  overview: `A payment arriving in the bank and an invoice being marked paid are two different events. In Xero, reconciliation is where you connect them. That distinction becomes useful as soon as a business takes payments through a card processor that deposits several customers’ payments in one lump sum. The person doing the books can see the individual sales while the statement shows a single deposit.

## Why the bank balance and the books can disagree

When moving from another ledger, choose a month you have already closed. Enter opening balances, import the bank statement and record one bill paid in two parts. Compare the outstanding balance with your old ledger before transferring the rest of the year.

## How Xero works

Xero uses machine learning to learn your categorization patterns over time, automatically suggesting categories for recurring transactions and reducing manual data entry.

The invoicing capabilities help businesses get paid faster through professional, customizable invoices with modern payment options. Xero lets you create branded invoices with your logo, colors, and custom fields that reflect your business identity. You can send invoices directly from the platform, track when recipients view them, and send automatic payment reminders for overdue invoices. Integration with payment processors like Stripe, PayPal, and Square allows customers to pay invoices with a single click, reducing payment friction and accelerating cash flow. For service businesses and freelancers, these invoicing features improve cash flow management and reduce time spent chasing payments.

Xero's expense tracking features simplify the process of recording and categorizing business expenses. The platform's mobile app lets you capture receipts with your phone's camera, automatically extracting key information like vendor, date, and amount using OCR technology.

The reporting capabilities provide clear insights into business financial health without requiring accounting expertise. Reports can be customized, filtered, and exported in various formats for sharing with accountants, investors, or lenders. For business owners making strategic decisions, these reports provide the financial visibility necessary to run their businesses effectively.

Xero calculates payroll automatically based on hours worked, salary information, and tax withholdings. Xero files payroll taxes automatically and provides employees with access to pay stubs and tax documents through a self-service portal. Native integrations with popular tools like Shopify, Stripe, PayPal, Gusto, Deputy, and HubSpot let you build business systems without manual data transfer between applications. Xero's app marketplace includes vetted integrations for specific industries and use cases, from inventory management for retailers to project tracking for service businesses.

## Automatic Bank Reconciliation

Xero's multi-currency capabilities help businesses that operate internationally manage transactions in different currencies. The platform automatically updates exchange rates daily and calculates gains and losses from currency fluctuations. You can create invoices, bills, and bank transactions in foreign currencies while maintaining consolidated financial reports in your base currency.

The platform's inventory management features help product-based businesses track stock levels and cost of goods sold. Xero lets you create inventory items with quantities, costs, and selling prices, automatically updating inventory counts when you create invoices or bills. The platform tracks inventory value on your balance sheet and calculates cost of goods sold on your profit and loss statement. For retailers, wholesalers, and manufacturers, these inventory features provide essential visibility into stock levels and product profitability without requiring separate inventory management systems.

Xero's collaboration features enable interaction between business owners, bookkeepers, and accountants. Accountants can review transactions, prepare tax returns, and provide advisory services without requiring physical access to your office or file transfers.

The platform's project tracking features help service-based businesses monitor project profitability and manage client work efficiently. Xero lets you create projects for specific clients or engagements, tracking time, expenses, and invoicing separately for each project. For consultants, agencies, and professional service firms, these project tracking features provide essential visibility into business performance at the engagement level.`,
  sources: [
    { label: 'Xero website', url: 'https://www.xero.com' },
  ],
}
