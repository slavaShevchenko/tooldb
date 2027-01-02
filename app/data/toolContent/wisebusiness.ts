import type { ToolContent } from '~/types/toolContent'

export const wiseBusinessContent: ToolContent = {
  overview: `A contractor who invoices in one currency and pays suppliers in another needs to track the amount invoiced, the amount received and any conversion cost. Keep those figures distinct when comparing payment routes.

## How Wise Business works

A business working across borders needs to receive money in foreign currencies, hold it, convert it and pay suppliers, contractors or employees abroad, which through a conventional bank usually means foreign accounts, correspondent charges and an exchange rate with a markup buried inside it. Wise Business replaces that with one online account, published fees and the mid-market exchange rate.

A client in the United States can pay by domestic ACH or wire as if you were an American company, and the money lands in your Wise balance rather than being converted at an intermediary bank's rate.

Wise prices each transfer using the mid-market exchange rate, the rate banks and currency markets trade at with each other, and charges a separate fee displayed before confirmation. There is no markup hidden inside the rate, which is the core difference from a bank or from a PayPal conversion. Speed depends on the corridor and how the transfer is funded.

A business paying fifty contractors in twenty countries can upload a single batch file or use the API to create all of those payments at once, schedule them, or set up recurring transfers for rent, salaries and subscriptions. Recipients do not need a Wise account, because payments settle into an ordinary local bank account. Every transfer produces a receipt and an audit trail, and balances move between your own currencies at the mid-market rate at any time.

The Wise Business debit card extends the account into spending. It draws from your multi-currency balances and converts at the point of sale using the same published rate, so a business with euro and dollar balances can spend both without pre-converting. A monthly ATM withdrawal allowance is typically included before per-withdrawal fees apply, with allowances depending on the country of registration.

## Multi-Currency Account

Team features and integrations make it usable as a company financial system. Transaction data exports to CSV and connects to accounting platforms such as Xero, while the Wise API and Wise Platform let software companies embed transfers into their own products.

A traditional bank offers credit, cash handling and in-branch service, but adds a markup to the exchange rate, charges SWIFT and correspondent fees, and takes days to settle. PayPal moves money internationally and holds balances, but converts at its own rate with a spread usually several times a Wise fee. Airwallex competes most directly on the same proposition with more emphasis on platform APIs and card issuing for technology companies. Payoneer is strong with marketplace sellers such as Amazon and Upwork vendors, and brokers such as OFX beat Wise on very large single transfers where a human negotiates the rate.

Activating local receiving account details can carry a one-time fee that varies by registration country, so it should be checked during signup. Each transfer costs a small percentage plus a fixed fee, both shown before confirmation, and receiving into your local account details may carry a small inbound fee in some currencies. Wise publishes fees per corridor on its website, and because they change with market conditions and regulation, the fee for a route should be checked there.

Depending on the jurisdiction it operates as an electronic money institution or a licensed money transmitter, so customer funds are safeguarded in segregated accounts or low-risk liquid assets rather than held as insured deposits. Protection schemes differ by country, and some US products involve partner banks with pass-through deposit insurance arrangements that need confirming for a specific balance. There is no lending, no overdraft and no business loan. Cash deposits and cheque handling are not supported, and certain entity types, industries and countries are restricted during onboarding, which involves verification that can take days.

Wise Business fits remote-first companies paying contractors in several countries, e-commerce sellers receiving marketplace payouts in foreign currencies, agencies billing overseas clients, software companies with international customers, startups that want to hold a few currencies without foreign bank accounts, and anyone whose bank quotes a conversion spread exceeding the Wise fee. It does not fit businesses that need credit facilities or overdrafts, cash-heavy operations, companies whose regulators or investors require funds to sit at a chartered bank, purely domestic businesses with no foreign currency exposure, or organizations that need a full treasury relationship from one institution.`,
  sources: [
    { label: 'Wise Business website', url: 'https://wise.com/business' },
  ],
}
