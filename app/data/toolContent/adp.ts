import type { ToolContent } from '~/types/toolContent'

export const adpContent: ToolContent = {
  overview: `For a company with several locations, compare one routine payroll with a correction from a prior pay period. Ask to see how each flows back into the accounting system and which changes require a service ticket.

## How ADP works

Complex scenarios like employees living in one state and working in another, employees with local city taxes, multi-entity companies, and special compensation like tips, commissions, and bonuses are handled correctly because ADP has processed these scenarios for decades.

HSA, FSA, commuter benefits, and voluntary benefits like life insurance and disability are all administered natively. Financial wellness tools include budgeting resources, student loan repayment programs, and emergency savings accounts. Lyric, ADP's financial wellness platform, provides personalized financial guidance to employees.

Global payroll services are delivered primarily through ADP's partner network coordinated by ADP Global Services. The model is less controlled than owned-entity providers but enables global coverage through a single vendor relationship. Time and attendance features are integrated with payroll for accurate pay calculation.

ADP Run can be set up in days with guided self-service. Vantage HCM implementations are multi-month projects with dedicated implementation teams. Mobile apps for iOS and Android provide employees access to pay slips, W-2s, time-off requests, benefits enrollment, and direct deposit management. Manager apps enable approvals and team management on mobile devices.

Integrations cover major business systems including QuickBooks, Xero, NetSuite, and Sage for accounting; major benefits carriers; and HRIS systems for companies wanting ADP for payroll with another system for HR. Global payroll is primarily partner-coordinated rather than owned entities, meaning less control than Remote or Deel.`,
  sources: [
    { label: 'ADP website', url: 'https://www.adp.com' },
  ],
}
