import type { ToolContent } from '~/types/toolContent'

export const softrContent: ToolContent = {
  overview: `A client portal needs to answer two questions. Can a customer find their own latest invoice, and can your staff update its status without publishing a new page? Start with two dummy organizations and inspect what each account is allowed to see.

## How Softr works

Softr serves non-technical founders, operations teams, and agencies who need custom business applications but lack development resources or budgets for traditional software projects. If your business processes live in Airtable bases or Google Sheets — client databases, inventory catalogs, job boards, resource directories, membership content — Softr converts that data into searchable, filterable, user-authenticated web applications in hours rather than months.

Softr's visual app builder uses a block-based system where you compose pages from pre-built components: lists with filtering and search, detail pages, forms for data entry, user dashboards, charts, and navigation structures. Each block connects to your data source with configuration rather than code. Conditional logic, calculated fields, and relationships between tables are handled through Softr's interface rather than requiring database queries or API calls.

## User Management

User management is built into the platform rather than requiring separate authentication services. Create member-only areas with user groups, permissions, and gated content. Client portals can restrict visibility to specific records based on user identity — clients see only their projects, students see only their courses, members see only their account information.

Softr deploys applications to custom domains with SSL certificates, SEO optimization, and analytics tracking. Applications are responsive by default, working across desktop, tablet, and mobile devices without separate mobile development. Integration with Zapier, Make, and native Airtable/Google Sheets connections enable workflows that extend beyond Softr's interface into other business systems.`,
  sources: [
    { label: 'Softr website', url: 'https://softr.io' },
  ],
}
