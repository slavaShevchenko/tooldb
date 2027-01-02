import type { ToolContent } from '~/types/toolContent'

export const attioContent: ToolContent = {
  overview: `A software vendor might sell to one company with several workspaces and a separate billing contact. Sketch the relationships before deciding whether each workspace needs its own record.

A flexible model can become hard to maintain when two teams create different fields for the same fact.

## How Attio works

Conventional customer relationship systems come with a schema: accounts, contacts, opportunities, activities, and a set of relationships between them that the vendor decided on twenty years ago. If your business does not fit that shape, you either bend your business to the software or you spend months configuring custom objects and fighting the result. Objects are created by you, attributes are defined by you, and relationships between objects are explicit and queryable. A company can model investors, portfolio companies, founders, deals, candidates, clients, projects, subscriptions or support tickets as first-class records with their own fields and links, and the same platform serves all of them.

Email and calendar sync from Google and Microsoft attach every communication to the right records automatically, so a contact's history is complete without anyone logging anything. Enrichment fills in company and person attributes from the data itself: industry, size, location, technology signals, role and seniority, social profiles. Records can be created from inbound form submissions, from domain detection on a website visit, or from an API call.

The interface is fast and keyboard-driven, with list views that behave more like a database query result than a report, saved views with filters and sorts across any attribute, and a command palette for navigation. Attio's responsiveness lowers the cost of checking something, which raises the frequency of use, which improves data quality, which improves the value of everything downstream.

Pipelines are configurable views over records with statuses, values and stage-based progression, and multiple pipelines can coexist for different processes. Deal tracking, forecasting and reporting build on the same underlying data, so a report is a query rather than a separate system. Dashboards aggregate metrics across objects, and because the objects are yours, the metrics can be yours too.

Automation is a rules engine: when a record matches conditions, perform actions such as updating a field, assigning an owner, sending a notification, creating a task, enriching a record or triggering a webhook. Automations are more capable than a lightweight CRM's and less capable than a dedicated workflow platform, which is the right balance for a CRM.

## Custom Data Model

Attio layers AI over the data model, so it can answer natural-language questions about the CRM, summarise a record's history, draft communications in the context of what is known about the person, suggest next actions and categorise inbound information. Because the AI operates on structured data you defined rather than on a generic schema, its answers are more useful than a chatbot bolted onto a fixed CRM.

The API and webhook support are developer-grade, and the platform is used by technical teams who integrate it with their product, data warehouse and internal tools. Close is built for inside sales with calling and SMS. Copper serves Google Workspace-centric teams. folk is the lightweight relationship CRM, closer in spirit but simpler in data modelling and without Attio's depth. Monday sales CRM and Notion-based approaches serve teams that want to build their own.

Enterprise agreements are quote-based and add single sign-on, granular access control, audit logging, data residency options and dedicated assistance. Enrichment is metered because it has a real per-lookup cost, so a company importing a large existing database should check allowances before migrating.

Flexibility is a cost as well as a benefit: someone has to design the data model, and a team that will not think about objects, attributes and relationships will produce a messy CRM and blame the tool. There is no marketing automation, no landing page builder, no email marketing suite and no content management, so Attio is one part of a stack and must be paired with other tools for inbound marketing. Ecosystem and integration breadth are smaller than Salesforce's or HubSpot's, and a niche integration may need building. Reporting is capable but not business-intelligence grade, and organisations with heavy analytical requirements will export to a warehouse.

Attio fits venture capital and private equity firms managing deals and portfolios, technology startups with product-led or non-standard sales motions, recruitment and talent businesses modelling candidates and roles, agencies and consultancies managing clients and projects, data-driven sales teams that want reporting over their own objects, and technical founders who want a CRM they can integrate with their product through an API.`,
  sources: [
    { label: 'Attio website', url: 'https://attio.com/pricing/eur' },
  ],
}
