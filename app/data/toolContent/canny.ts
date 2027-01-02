import type { ToolContent } from '~/types/toolContent'

export const cannyContent: ToolContent = {
  overview: `When several buyers ask for “better reports,” keep the original examples. One may need a printable invoice while another wants raw data for analysis. A combined vote count can hide two independent problems.

Record which use case the planned release will actually cover before changing a request's status.

## How Canny works

A user submits a post describing something they want or a problem they have, other users vote on it and comment, and the product team triages it. Comments add context that the original post lacks, including workarounds people have found and the specific circumstances in which the gap hurts.

Canny identifies likely duplicates and merges them, preserving the votes, so a request that has been asked for two years shows two years of accumulated demand rather than twelve posts with nine votes each. Board structure organises feedback by audience or by product area. A public board can be open to everyone, showing what has been requested and what the team has decided. Multiple boards serve different purposes: a feature request board, a bug board, an integration request board, or separate boards per product line.

Status changes close the loop, and this is the part that builds trust with users. A post moves through statuses such as open, under review, planned, in progress and complete, and when the status changes, everyone who voted or commented is notified. A feedback board where nothing visibly changes becomes a complaint graveyard that people stop visiting.

The roadmap publishes what the team intends to do, drawn from the same data, in three columns or as a timeline. Roadmaps can be public, private or shared with specific customer segments, which allows an enterprise sales team to show a prospect what is coming without publishing it to everyone.

A request can therefore be evaluated not by raw vote count but by weighted demand: how much revenue is asking for this, which segments, and whether the requesters are the customers the business is trying to retain or expand.

## Voting and Prioritisation

Integrations determine whether feedback stays connected to the rest of the workflow. Jira integration pushes accepted requests into engineering tracking with two-way status sync, so a post updates automatically when the linked issue moves. Slack and Discord notifications surface new and voted feedback where the team already works. Intercom, Zendesk, Help Scout and other support tools attach feedback context to conversations and allow agents to link a ticket to a post, which is how support-originated demand gets counted rather than lost. Salesforce, HubSpot and other customer relationship management systems connect feedback to account records.

Artificial intelligence features assist with categorisation, summarisation of long comment threads, detection of similar posts and drafting of responses, which reduces the manual triage burden that otherwise determines whether a feedback process survives contact with volume.

Nolt is the minimalist option: a clean board, voting, statuses, roadmap, single sign-on and custom domain at a flat price, with less depth and no segmentation or integration richness. GitHub Issues serves open-source projects where the users are developers, and Discussions handles conversational feedback, but neither provides the customer-segment weighting that a commercial product needs.

Vote count is a weak prioritisation signal on its own, and a team that ranks its roadmap by votes will build what its most vocal users want rather than what moves the business; segmentation and revenue weighting mitigate this but require the data to be connected and maintained. Participation decays without active management: someone must triage, respond, update statuses and publish changelog entries, and if that role is unowned the board becomes evidence of neglect rather than of listening.`,
  sources: [
    { label: 'Canny website', url: 'https://canny.io' },
  ],
}
