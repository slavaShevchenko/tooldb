import type { ToolContent } from '~/types/toolContent'

export const resendContent: ToolContent = {
  overview: `A signup flow needs a clear response when an invitation gets delayed. Test with controlled addresses and keep an application record of each send. A user clicking twice should get a predictable outcome even if the first request took longer than expected.

## How Resend works

Created by the team behind React Email — the popular library for building email templates with React components — Resend provides transactional and marketing email through beautifully designed APIs, dashboards, and native React Email integration.

React Email helps you build email templates using React components with full TypeScript support, hot reloading during development, and preview tools showing rendering across email clients. Resend provides native integration with React Email, enabling workflows from template development to production sending.

SDKs for Node.js, Python, Ruby, Go, PHP, and other languages provide idiomatic interfaces matching each language's conventions. Resend's SDKs include TypeScript definitions with strict typing for API requests, responses, and error handling. Developers catch errors at compile time rather than runtime.

Resend's dashboard shows exactly how emails render in Gmail, Outlook, Apple Mail, and other major email clients. Developers see rendering issues before sending to production, preventing the embarrassing experience of emails displaying incorrectly for customers.

Resend tracks every email event — sent, delivered, opened, clicked, bounced, complained — and pushes these events through webhooks to applications. The event data includes rich context for debugging and analysis. Resend guides users through SPF, DKIM, and DMARC setup with clear instructions, validation checks, and monitoring. The dashboard shows authentication status and alerts about configuration issues.

## React Email

Resend stores templates with variables, enabling personalized sending without rebuilding HTML for each email. Templates support layouts for consistent headers and footers across email types. The template interface integrates with React Email for component-based template development.

Dashboards show delivery rates, open rates, click rates, and engagement patterns over time. Filtering by template, recipient domain, or time period enables understanding which emails perform well. Resend provides documentation with code examples, integration guides, and troubleshooting resources. The developer community shares implementations, patterns, and solutions.

Organizations with established email infrastructure may hesitate to migrate to newer platforms. The ecosystem of integrations and community resources, while growing, doesn't match mature alternatives. The platform's modern focus may not serve all use cases.

For modern development teams building applications with contemporary tools and practices, Resend provides email infrastructure that matches their workflow and expectations rather than forcing adaptation to legacy platforms.`,
  sources: [
    { label: 'Resend website', url: 'https://resend.com' },
  ],
}
