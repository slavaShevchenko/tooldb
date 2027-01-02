import type { ToolContent } from '~/types/toolContent'

export const folkContent: ToolContent = {
  overview: `A partnership lead may meet the same person through a conference list and a mutual introduction. Merging records is useful only if it preserves both sources and the colleague who made the introduction.

Keep a person's current employer separate from the company attached to an older conversation.

## How folk works

Folk is a relationship management platform, and the lowercase styling is deliberate: the product is built around the idea that business runs on people you know rather than on records in a database. It is a CRM in the technical sense, but its design choices come from a different observation than the one that shaped Salesforce. Large CRMs were built to manage a sales process at scale, with strict data hygiene, required fields, approval workflows and reporting for management.

Contacts are people and companies, enriched automatically: paste an email address or a LinkedIn profile URL and folk pulls in name, role, company, company size, industry, location and social profiles. Manual entry is the reason most small-team CRMs become stale within months; automatic enrichment removes it. Contacts can hold multiple relationships, so one person can be simultaneously a prospect, an investor and a friend, with different context in each, which a conventional CRM with a single account-to-contact hierarchy handles awkwardly.

Pipelines are tables with custom columns and statuses, and they are deliberately generic. The same structure serves a sales pipeline, a candidate pipeline, a fundraising pipeline, a partnership list, an event guest list or a client roster. Fields are customisable, views can be filtered and saved, and cards can be moved by drag and drop.

A small team can therefore run outbound campaigns from the same place it manages relationships, without a separate sending tool. Sending limits and deliverability behaviour are appropriate for a sales team working its own network and a moderate volume of targeted outreach, not for industrial-scale cold email, which is a different product category.

Conversations from WhatsApp can be captured against contacts, which for a team selling in Europe, Latin America, the Middle East or Asia is more relevant than another email feature. Automation covers the repetitive parts: when a contact reaches a status, send an email, create a task, notify a colleague, add a tag or update a field. Automations are condition-based and simple to build, which is the right level for a small team, and they are not an attempt to compete with a workflow platform.

## Automation and Sync

Segmentation and dynamic lists allow grouping contacts by any attribute, including engagement signals, so a team can build a list of every founder in a specific geography who opened the last campaign and has not replied. Analytics report on pipeline value, activity volume and campaign performance at a level appropriate for a small team rather than for a revenue operations function.

Integrations and an API connect folk to other systems, with native links to common tools and Zapier covering the long tail.

Enrichment is metered because it has a real per-lookup cost from data providers, so a team importing a large list should expect to consume credits quickly and should check the allowance before migrating. Automation is simple rather than powerful, and complex conditional workflows belong in a dedicated tool. There is no marketing automation, no landing page builder, no service desk and no content system, so folk is one part of a stack rather than a suite.

The honest test is whether the tool will still be updated in six months: folk's automatic enrichment and email sync are what make that likely, and if a small team cannot get those connected, no CRM will survive contact with a busy quarter.`,
  sources: [
    { label: 'folk website', url: 'https://www.folk.app/' },
  ],
}
