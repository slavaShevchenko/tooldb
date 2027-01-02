import type { ToolContent } from '~/types/toolContent'

export const smartleadContent: ToolContent = {
  overview: `A sales coordinator needs to know who owns a conversation after someone replies. Centralizing messages helps only if the other campaigns and the CRM also reflect a request to stop contact.

Use internal test addresses to inspect duplicate records, reassignment and opt-outs before involving recipients.

## How Smartlead works

The core architectural idea is mailbox rotation across multiple sending accounts. Alongside rotation, the platform applies per-mailbox daily limits, randomised sending windows that mimic human working hours, and spacing between messages, all of which reduce the pattern regularity that filters detect.

Warmup works by exchanging messages with a network of other mailboxes, opening them, replying, marking some as important and moving some out of spam, which builds a history of normal engagement.

Domain and mailbox rotation can be adjusted based on those signals, pulling a degraded sender out of rotation before it damages a campaign. Authentication setup, covering SPF, DKIM and DMARC records plus the newer requirements that major mailbox providers impose on bulk senders, is guided by the platform, and getting these right is now mandatory rather than optional for anyone sending at volume.

Campaign construction is multi-step and multi-channel in a limited sense. You build sequences of emails with delays between steps, personalisation fields drawn from lead data, conditional branching based on opens, clicks or replies, and A/B testing of subject lines and body copy. Scheduling controls when sends happen across time zones.

The master inbox collects replies from every connected mailbox in one place, which solves a real operational problem: with thirty sending accounts, replies land in thirty places. Centralised reply handling, with the ability to respond, mark interest, unsubscribe or push a conversation to a CRM, is what makes high-volume outbound manageable by a small team. Reply detection and automatic categorisation separate positive responses from out-of-office messages and refusals, so a human only looks at what matters.

## Campaign Sending

White-labelling allows an agency to present the platform to clients under its own brand, with client-level portals, separate workspaces and consolidated billing. An API and webhook support allow campaigns, leads, mailboxes and results to be driven programmatically, which is how lead generation agencies and sales-tooling companies build products on top of it rather than clicking through an interface.

Mailshake is simpler and sales-team oriented, combining email with phone and LinkedIn in one cadence, with a built-in lead database, and is less infrastructure-focused. Apollo is not primarily a cold email tool but a sales intelligence platform with a very large contact database and engagement features, and for many teams it replaces both a data provider and a sending tool. On the deliverability side, dedicated warmup and monitoring tools exist but are largely subsumed by the platforms.

The important modelling point is that the software subscription is a small part of the true cost of high-volume outbound: you also pay for domains, mailboxes across those domains, lead data from a provider, email verification, and the human time to write sequences and handle replies.

In the European Union and the United Kingdom, sending unsolicited commercial email to individuals generally requires consent, with narrow exceptions for existing customers; the penalties are real and enforcement is not theoretical. In the United States, the CAN-SPAM Act permits unsolicited commercial email but mandates accurate headers, a functioning unsubscribe mechanism, a physical postal address and honouring of opt-outs. Canada, Australia and others have their own regimes. Reply quality at volume is low, and the return depends heavily on list quality and message relevance rather than on the software.`,
  sources: [
    { label: 'Smartlead website', url: 'https://www.smartlead.ai/' },
  ],
}
