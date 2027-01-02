import type { ToolContent } from '~/types/toolContent'

export const ghostContent: ToolContent = {
  overview: `A local paper can publish an article online and send the issue to subscribers. Decide which updates deserve a second email. A correction on the web cannot change the copy already sitting in an inbox.

## How Ghost works

The open-source platform serves publishers wanting ownership of their content, audience relationships, and revenue streams without platform dependency or advertising-based business models. Professional publishing capabilities distinguish Ghost from basic blogging platforms. Ghost natively handles member registration, subscription payments, tiered access levels, and content gating without requiring plugins or external membership platforms. Publishers monetize content directly through subscriptions rather than relying on advertising revenue or external payment systems.

Ghost automatically sends new content as email newsletters to subscribers and members with customizable templates and segmentation. Publishers build email audiences alongside web audiences without separate newsletter platforms. Ghost's source code is publicly available, enabling self-hosting on own infrastructure for complete control over content, data, and platform. Organizations avoid vendor lock-in and platform dependency that plague proprietary publishing systems.

Writers focus on content creation rather than fighting with formatting tools. The editor balances power with simplicity, serving both casual bloggers and professional journalists. Ghost generates sitemaps, structured data, canonical URLs, and meta tags automatically while providing customization options for advanced SEO control.

Ghost's theme architecture allows complete design control through Handlebars templates and CSS. Publishers create distinctive visual identities matching their brands rather than accepting generic blog templates. Ghost's RESTful API provides programmatic access to content, enabling headless CMS implementations where Ghost manages content while custom frontends display it.

Organizations wanting Ghost's features without infrastructure management use official hosting while retaining ability to export and self-host anytime. Ghost handles multiple contributors with distinct author profiles, permissions, and editorial workflows. Publications with several writers manage content collaboratively while maintaining individual attribution and accountability.

Ghost integrates with analytics platforms providing traffic, engagement, and subscription metrics. Publishers understand content performance and audience behavior to inform editorial decisions and business strategy. Self-hosting requires server administration expertise that some publishers lack, though managed hosting addresses this.`,
  sources: [
    { label: 'Ghost website', url: 'https://ghost.org' },
  ],
}
