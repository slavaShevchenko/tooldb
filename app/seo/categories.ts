import type { ToolCategory } from '~/constants/tool-categories'

export const categoriesSeo = {
  title: 'Software categories | ToolDB',

  description: 'Browse software by category, from accounting and ecommerce to design, web development and customer support.',

  onPageDescription: 'Choose a category to see the tools in it. If you need a specific product, use the search on the home page.',

  canonical: 'https://tooldb.org/categories',
}

export const categoryTitles = {
  ai: 'AI Tools for Writing, Coding, Images and Video',
  analytics: 'Web Analytics, Product Analytics and Reporting Tools',
  communication: 'Team Chat, Business Phone and Customer Support Tools',
  community: 'Community Platforms for Groups, Events and Memberships',
  crm: 'CRM Software for Contacts, Deals and Sales Pipelines',
  design: 'Design Tools for Graphics, UI and Prototyping',
  ecommerce: 'Ecommerce Platforms, Checkout and Fulfillment Tools',
  education: 'Online Course Platforms and Teaching Tools',
  finance: 'Accounting, Invoicing and Budgeting Software',
  hr: 'HR Software for Hiring, Onboarding and Payroll',
  marketing: 'Email Marketing, Advertising and Social Media Tools',
  media: 'Audio and Video Recording, Editing and Publishing Tools',
  productivity: 'Task Managers, Note Apps and Project Management Tools',
  sales: 'Sales Prospecting, Outreach and Follow-Up Tools',
  security: 'Security Tools for Passwords and Access Management',
  seo: 'SEO Tools for Keyword Research, Site Audits and Rankings',
  'web-development': 'Web Development Tools, Website Builders and Hosting',
} satisfies Record<ToolCategory, string>
