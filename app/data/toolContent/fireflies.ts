import type { ToolContent } from '~/types/toolContent'

export const firefliesContent: ToolContent = {
  overview: `Fireflies turns recorded meetings into transcripts, summaries and follow-up material that colleagues can search afterward. Its strongest use case is a conversation that several people need to consult for different reasons. The project lead wants decisions, the engineer wants the exact wording of a constraint and a colleague who missed the call wants to know whether they have been assigned anything.

## What belongs in the summary

Use a planning call where the group changes its mind. If the first deadline survives in the summary after the team agreed on a later one, the notes need a human pass before they become tasks. Agree on recording and sharing with everyone involved first.

For a weekly planning call, it helps to keep decisions, proposals and open questions separate. “We could ship Friday” is a proposal. “We will ship Friday if the vendor signs the agreement” is conditional. Removing that last clause changes what the team should do next. Keep an example of each in the recording you use to evaluate the service.

Fireflies offers summary templates and lets you change which sections appear. Time-stamped notes group parts of the meeting and lead back to the transcript. Those links give a reviewer a way to resolve uncertainty quickly. If a number looks wrong, find the moment it was discussed and listen to the surrounding exchange before sending the summary on.

## Turning a meeting into work

A list of action items can be useful even when it contains mistakes, provided that someone owns the review. Pick a person to confirm the names, due dates and conditions after each meeting. Send the agreed tasks to the system where the team normally works and leave a reference to the original conversation for context.

A sales call needs a slightly different approach. The buyer might promise to ask their procurement team about a date. That doesn’t mean the date has been approved. Separate what the buyer agreed to investigate from the commitments made by the seller. A follow-up email should give both sides an opportunity to correct the record.

## Deciding which meetings to include

Some teams need searchable records of customer training but have no reason to keep every informal conversation. Establish which calls the assistant should join, who can open recordings and what access guests receive. Review a shared link from a participant account before rolling out an automatic sharing rule.

A ten-minute daily check-in may need little more than a written list of blockers. For a detailed technical workshop with several people joining late, the ability to locate one answer in a long recording can justify the extra review time. Ask an absent teammate to find the original decision and explain it back. That gives you a concrete measure of how useful the notes will be.`,
  sources: [
    { label: 'Fireflies.ai website', url: 'https://fireflies.ai' },
    { label: 'Fireflies meeting summaries and timestamps', url: 'https://guide.fireflies.ai/articles/9547055509-fireflies-ai-meeting-summaries' },
  ],
}
