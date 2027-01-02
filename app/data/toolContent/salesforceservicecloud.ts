import type { ToolContent } from '~/types/toolContent'

export const salesforceservicecloudContent: ToolContent = {
  overview: `A customer reports the same outage through two channels. Link the reports to the right account and route the issue to a specialist. Check what the account manager can see while the support team is still investigating.

## How Salesforce Service Cloud works

When a customer contacts support, the agent immediately knows the customer's value, recent purchases, open opportunities, and historical issues.

Einstein AI uses the unified Salesforce data for predictive insights and automation. Einstein Case Classification automatically categorizes incoming cases based on historical patterns. Einstein Article Recommendations surfaces relevant knowledge articles to agents during case handling. Einstein Reply Recommendations suggests agent responses based on similar resolved cases. Einstein Bots handle routine inquiries through conversational interfaces. Einstein Prediction Builder enables custom predictions without code — for example, predicting case resolution time or customer satisfaction.

Field Service extends Service Cloud beyond digital channels to on-site service operations. The Field Service module manages field technicians, scheduling, dispatching, mobile work orders, and parts inventory. Technicians use mobile apps for job details, navigation, customer signatures, and parts consumption. Schedulers optimize routes and assignments based on skills, location, and availability.

Knowledge articles integrate directly with cases, surfacing relevant content to agents during case handling. Self-service communities enable customers to search knowledge and resolve issues independently. Service Cloud Analytics provides pre-built reports on case volume, resolution time, agent productivity, and customer satisfaction. Custom report types enable analysis across service, sales, and marketing data.

## Field Service

Service Console provides agents with a unified workspace combining case details, customer information, knowledge articles, interaction history, and communication tools in a single interface. The console is customizable with configurable layouts, macros for common responses, and keyboard shortcuts for efficiency. For agents handling high volumes of cases, the console design maximizes productivity.

Change management is critical — Service Cloud's power requires organizations to adapt processes and train users extensively. Role-based interfaces present relevant capabilities to agents, supervisors, and administrators. The interface is functional and but less modern than consumer-grade helpdesks.

Mobile apps for iOS and Android provide agents with case management capabilities and field service technicians with mobile work orders. For field service technicians and traveling agents, mobile access is essential.`,
  sources: [
    { label: 'Salesforce Service Cloud website', url: 'https://www.salesforce.com/service/' },
  ],
}
