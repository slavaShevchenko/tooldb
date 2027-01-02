import type { ToolContent } from '~/types/toolContent'

export const autopilotContent: ToolContent = {
  overview: `Autopilot used a visual canvas to show how a contact moved from an event to a message. The name still appears in campaign notes, agency handovers and integration guides. Ortto is the current place to investigate the product family. Start with the actual behavior of a working campaign, because the names of individual controls tell only part of the story.

## What to keep from an Autopilot journey

A customer joins a trial on Friday, receives a welcome message and books a call on Monday. The campaign needs to know the difference between a person who has booked and someone who has simply opened the invitation. In a handover, record where that event comes from and how long it takes to arrive. A nightly import could leave a morning reminder in the queue.

Someone taking over an old Autopilot campaign should start with the entry conditions and exclusions. Names in an old diagram can outlive the fields or integrations they refer to.

## Rebuilding a journey

Draw the shortest successful path first. Then add the people who should leave it early, such as a buyer, a person who unsubscribed or a customer already talking to support. Keep the copy alongside the rule that selects it. A folder of exported emails rarely explains which version went to which reader.

For a migration, compare the old and new audience counts at each step using a small group of test contacts. Look closely at people in a waiting period on the day of the switch. Starting everyone again risks sending the same introduction twice, while moving only new contacts can strand existing customers halfway through a sequence.`,
  sources: [
    { label: 'Autopilot website', url: 'https://ortto.com/autopilot/' },
  ],
}
