import type { ToolContent } from '~/types/toolContent'

export const featurebaseContent: ToolContent = {
  overview: `A support agent can identify a missing feature during a customer conversation. The product team needs the problem and its context, while a public request should omit private account details.

A later release should close the loop with the person who first reported the need.

## How Featurebase works

Users post a request or a problem, others vote and comment, and the team triages with statuses such as open, under review, planned, in progress and complete. Posts can be labelled and categorised, sorted by votes, recency, comment activity or the attributes of the people who voted, and searched. Status changes notify voters and commenters automatically, which is the mechanism that sustains participation; a user who asks for something and later receives an email saying it shipped is a user who asks again.

AI summarisation condenses long comment threads into the substance of what users want, categorisation assigns labels without human effort, and drafting assists with responses and changelog entries. For a small team without a dedicated product operations person, this automation is the difference between a board that stays current and one that falls behind.

Embedding feedback collection inside the product means a user reports a problem while looking at it, in context, with their identity and page attached. The widget can also surface the roadmap and existing posts, so a user sees that others have asked for the same thing and adds a vote rather than a duplicate.

## Feedback Board

The roadmap publishes intent, either publicly to everyone or privately to specific segments. Its internal value is discipline, because publishing a roadmap forces prioritisation to be explicit and creates accountability for what was promised.

Nolt is the minimalist choice: a clean board, voting, statuses, roadmap, single sign-on and custom domain at a flat price, without segmentation depth or AI. Productboard is the upmarket product management platform treating feedback as one input into structured prioritisation, objectives, research and portfolio roadmaps, at a much higher price and with correspondingly more process. Upvoty, Feedbear, Receptive, Hellonext and Chisel serve adjacent mid-market niches. GitHub Issues and Discussions work for open-source projects whose users are developers.

Vote counts are a weak prioritisation signal in isolation, and a team that ranks by votes builds for its most vocal users rather than for its business; segmentation mitigates this but requires attributes to be connected and kept accurate, which is engineering work someone must own. AI grouping is probabilistic and occasionally merges posts that are different or fails to merge ones that are the same, so a human must review before the merged count is trusted. Participation decays without active ownership: triage, response, status updates and changelog publication must be someone's job, and an unowned board becomes evidence of neglect.`,
  sources: [
    { label: 'Featurebase website', url: 'https://www.featurebase.app' },
  ],
}
