import type { ToolContent } from '~/types/toolContent'

export const sitebulbContent: ToolContent = {
  overview: `A single developer may prefer a local crawl while fixing navigation on a staging site. An agency running audits for several clients needs to think about long crawls, shared access and whether someone has to leave a workstation running overnight.

## How Sitebulb works

Visual crawl maps distinguish Sitebulb from traditional crawlers that output data tables and spreadsheets. The platform generates interactive visualizations showing site architecture, internal linking structure, and crawl depth in graphical formats. Many contemporary websites built with React, Vue, or Angular frameworks require JavaScript execution to render content that search engines can index.

Sitebulb offers both desktop and cloud versions serving different use cases. The desktop application runs locally on Windows or Mac machines, processing large sites quickly while keeping data private. Sitebulb allows comparing any two audits to visualize changes in site health, issue counts, and technical metrics.

The audit reporting system generates client-ready reports without requiring extensive manual formatting. Reports include visualizations, prioritized recommendations, and supporting evidence that agencies can deliver directly to clients or use internally for project scoping. Solo SEO consultants use Sitebulb for client audits and technical SEO projects. In-house SEO teams use Sitebulb for ongoing site health monitoring and technical debt identification.

Teams need to pair Sitebulb with other tools for complete SEO workflows covering content optimization, link building, and performance tracking. The platform's educational approach helps users learn technical SEO while using the tool. Each audit hint includes explanations of why the issue matters, how it affects search visibility, and specific steps to resolve it.`,
  sources: [
    { label: 'Sitebulb website', url: 'https://sitebulb.com' },
  ],
}
