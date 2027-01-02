import type { ToolContent } from '~/types/toolContent'

export const netsuiteContent: ToolContent = {
  overview: `Follow one order through two warehouses, a partial shipment and a credit. Ask the implementation team to show the accounting entry behind each change. This gives finance and operations a common case against which to judge proposed customizations.

## How NetSuite works

Financials, inventory, orders, procurement, CRM, and e-commerce all share one real-time data model, meaning a sales order automatically updates inventory, generates an invoice, recognizes revenue on schedule, and flows into consolidated financial statements without integration layers or manual reconciliation.

A controller can produce consolidated financial statements across ten subsidiaries in five currencies in minutes, a task that takes days or weeks using spreadsheets and SMB accounting tools. Subsidiaries can operate in local currencies and local chart of accounts while reporting rolls up to parent-entity standards.

Inventory and order management extend NetSuite beyond accounting into operations. The platform manages inventory across multiple warehouses with bin-level tracking, lot and serial number control, demand planning, and replenishment automation. Order management handles the full order-to-cash cycle from quote to fulfillment to invoice to payment. Procurement covers purchase requisitions, approvals, receiving, and vendor bill matching. For product businesses, distributors, and manufacturers, this operational depth means one system manages both the physical and financial sides of the business rather than requiring separate ERP-class tools.

SuiteCloud is NetSuite's customization and extension platform, enabling organizations to adapt the system without replacing it. SuiteScript lets developers build custom business logic in JavaScript. SuiteFlow enables no-code workflow automation for approvals, notifications, and process routing.

Planning and budgeting capabilities support financial planning and analysis workflows. SuiteSuccess editions bundle industry-specific configurations for software, wholesale distribution, manufacturing, retail, and nonprofit verticals at fixed price points. Implementation is a structured project rather than a self-serve signup. Organizations should budget implementation time and cost realistically rather than treating NetSuite as a software purchase.

The user experience reflects enterprise software depth rather than consumer simplicity. Role-based dashboards present relevant KPIs and workflows to each user type — controllers see financial close status, warehouse managers see pick lists, sales reps see opportunities. The interface offers extensive functionality but requires training for proficiency, contrasting sharply with FreshBooks' freelancer-friendly simplicity or Xero's design.

Standard financial statements, customizable reports, saved searches, and scheduled distribution cover routine reporting needs. SuiteAnalytics provides deeper analytical capabilities with workbook-style analysis across operational and financial data. Customization power means poorly designed configurations create long-term maintenance burdens.`,
  sources: [
    { label: 'NetSuite website', url: 'https://www.netsuite.com' },
  ],
}
