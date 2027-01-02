import type { ToolContent } from '~/types/toolContent'

export const aircallContent: ToolContent = {
  overview: `Try transferring a caller from sales to support during a busy period. The person taking over should see enough context to continue without asking for the same details again. Repeat after closing time to hear what the caller experiences.

## How Aircall works

Aircall gives a team business phone numbers and a way to route incoming calls to the right people. A sales desk might work through a list with the Power Dialer. A support desk has a different priority. A colleague answering the next call needs the history behind a ticket before asking the customer to repeat their story.

## What to put in the call record

Try a call where the customer corrects a delivery date halfway through the conversation. Compare the final agreement with the notes that reach the CRM. If you use an automatic summary, have the person who took the call confirm the dates and any promises before assigning follow-up work.

## The call that arrives twice

A customer rings sales, gets disconnected and calls the support number. The second agent needs the name of the first colleague, the promise they made and a way to resume the conversation. Rehearse this with two real extensions and a sample contact.

Inspect the customer record afterwards. Separate entries for the two numbers can make one unresolved inquiry look like two unrelated calls.`,
  sources: [
    { label: 'Aircall website', url: 'https://aircall.io' },
  ],
}
