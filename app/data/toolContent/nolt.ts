import type { ToolContent } from '~/types/toolContent'

export const noltContent: ToolContent = {
  overview: `A public idea board can reduce repeated questions about the same request. Write status updates that describe what changed and what remains open, especially when only part of a popular suggestion is included in a release.

A vote indicates interest. An example of the problem tells the team what to design.

## How Nolt works

A user submits a post describing what they want or what is broken. Comments add the context a post lacks, including how people work around the gap and under what circumstances it hurts. Posts can be searched, filtered by status and category, and sorted by votes or recency. The team triages by changing status, typically open, under review, planned, in progress, declined or complete, and status changes notify everyone who voted or commented.

A visible declined status with an explanation, even a brief one, communicates that the request was considered, and it frequently surfaces useful information: the reason might be that the problem is solved differently, that it is planned for later, that it does not fit the product's scope, or that the team disagrees about its importance.

The roadmap is generated from statuses rather than maintained separately, which is the practical benefit of keeping everything in one dataset. Posts marked planned or in progress appear on a public roadmap showing what the team intends to do, and because it is derived rather than duplicated, it cannot drift out of sync with the board. A roadmap can be public to everyone or restricted to logged-in users. Its external value is a trust signal for a customer evaluating the product; its internal value is that publishing intent forces prioritisation to be explicit.

Identity is handled through single sign-on and through the ability to require login before voting or posting. Nolt's approach to this is simpler than the segment-driven weighting in larger platforms; the identification is there and can be combined with your own data through the API, but the platform does not build the revenue-weighted prioritisation view for you. For a small team this is usually fine, and for a company whose prioritisation depends on which accounts are asking, it is a gap.

Integrations cover the workflow that matters: Slack or Discord notifications when a post arrives or reaches a vote threshold, which keeps triage from depending on someone remembering to look; Jira and GitHub for pushing accepted requests into engineering tracking; and an API for anything else. The set is narrower than Canny's or Featurebase's, and teams with support-tool integrations as a requirement should verify coverage before committing, since linking a support conversation to an existing post is how support-originated demand gets counted rather than lost.

## Feedback and Voting

Setup takes minutes: create a board, set a name and description, configure login requirements, choose a custom domain, install a widget or link, and start. There is no data model to design, no permissions matrix to reason about and no migration project.

GitHub Issues and Discussions serve open-source projects whose users are developers and who already live there. Subscription is billed monthly or annually at a flat rate rather than per seat, and the single price includes the board, voting, statuses, roadmap, changelog, single sign-on, custom domain, integrations and API access.

The integration set is narrower than the leaders', so a team that needs feedback linked from Zendesk, Intercom, Salesforce or HubSpot should verify support rather than assume it. There is no built-in revenue or segment weighting, so prioritisation by who is asking requires combining Nolt data with your own through the API and doing the analysis elsewhere. Artificial intelligence assistance for grouping duplicates, summarising threads and categorising is limited relative to Featurebase or Canny, and at volume duplicate fragmentation becomes a manual problem. Multiple boards and private boards are more constrained than at the larger platforms, which matters for a company with several products or that needs an internal-only board alongside a public one.

The honest summary is that Nolt optimises for the team's attention rather than for capability, and for a small product company that is often the scarcer resource; the way to decide is to ask whether anyone will own the loop, because a simple tool with an owner beats a tool without one.`,
  sources: [
    { label: 'Nolt website', url: 'https://nolt.io/' },
  ],
}
