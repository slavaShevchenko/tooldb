import type { ToolContent } from '~/types/toolContent'

export const billContent: ToolContent = {
  overview: `An accounts payable clerk, a department manager and a business owner may all need to act on a single supplier invoice. BILL gives them a shared record to work from. It separates entering the bill from approving the expense and releasing the payment. That separation is particularly useful when the person who understands the purchase has no reason to access the company’s bank account.

## What happens between receiving a bill and paying it

An invoice arriving twice is a good test for a new payables process. Forward a sample by email and upload a second copy with a different filename. Check what the approver sees before authorizing anything. Use a demo environment for the exercise.

## How BILL works

BILL (formerly Bill.com) is a financial operations platform that automates and simplifies accounts payable, accounts receivable, and payment processing for small and medium-sized businesses. BILL lets you receive bills via email, mail, or direct upload, automatically extracting key information like vendor name, amount, due date, and invoice number using intelligent document recognition. You can create customized approval workflows that route bills to appropriate team members based on amount thresholds, vendor categories, or expense types.

BILL supports ACH bank transfers, paper checks, virtual cards, and international wire transfers, so you can choose the optimal payment method for each vendor and situation. You can schedule payments to optimize cash flow, taking advantage of early payment discounts when beneficial or delaying payments to preserve cash when necessary. Virtual card payments provide cash back rewards on vendor payments, creating additional value from routine business expenses.

BILL's accounts receivable features help businesses collect payments from customers efficiently while maintaining positive relationships. You can create and send professional invoices with multiple payment options, set up automatic recurring invoices for subscription or retainer clients, and configure automated payment reminders for overdue accounts. You can accept credit card payments, ACH bank transfers, and digital wallets, giving customers flexibility in how they pay. The platform tracks invoice status in real-time, showing when invoices are viewed and when payments are received.

The platform's cash flow management tools provide visibility and control over business finances that manual processes cannot match. BILL's dashboard shows upcoming bills, expected customer payments, current cash balances, and projected cash positions over time. You can model different payment scenarios to understand how timing decisions affect cash availability. For business owners and financial managers responsible for cash management, these tools provide the visibility necessary to make strategic financial decisions with confidence.

Native integrations with QuickBooks Online, QuickBooks Desktop, Xero, Sage Intacct, and NetSuite automatically sync bills, payments, invoices, and receipts, maintaining accurate books without duplicate data entry. The platform's sync is bidirectional, meaning that vendor and customer information created in your accounting system is available in BILL, and transactions processed in BILL appear correctly in your accounting records.

## Multi-Method Payments

BILL lets you create multi-level approval hierarchies based on payment amounts, vendor categories, or expense types. BILL's vendor and customer management features help businesses maintain strong relationships with their financial partners. The platform stores complete contact information, payment preferences, communication history, and transaction records for every vendor and customer. You can set up preferred payment methods, track payment history, and manage contact information centrally. The communication tools let you send payment notifications, request invoice copies, and resolve discrepancies efficiently.

The platform's international payment capabilities help businesses that work with global vendors and customers manage cross-border transactions efficiently. You can pay vendors in their local currencies, track international payment status, and manage foreign currency transactions within the same platform used for domestic payments.

BILL's mobile applications provide full functionality on iOS and Android devices, allowing financial managers and approvers to stay productive while away from their desks. The mobile apps include bill review and approval, invoice creation, payment scheduling, and cash flow monitoring features.

The platform's firm portal allows accountants to access all client BILL accounts from a single dashboard, streamlining bill payment and invoice management across their entire client base.`,
  sources: [
    { label: 'BILL website', url: 'https://www.bill.com' },
  ],
}
