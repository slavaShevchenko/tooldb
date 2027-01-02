import type { ToolContent } from '~/types/toolContent'

export const outreachContent: ToolContent = {
  overview: `When a buyer postpones a decision, the account owner needs to update the forecast and delay any earlier follow-up. Map which changes happen in the CRM and which belong in the representative's task list.

A forecast is only useful if the team agrees on what qualifies a deal for each stage.

## How Outreach works

A sequence is a defined series of steps that a rep works through with a prospect: send this email, wait two days, make this call with this talking point, send that email, connect on LinkedIn, wait, follow up. Steps are automated where they can be, meaning emails send on schedule without the rep acting, and manual where they must be, meaning a call or a personalised message appears as a task. Personalisation fields pull from CRM and prospect data. Sequences stop automatically when a prospect replies or when a meeting is booked, which is the behaviour that makes automation acceptable rather than spam.

Email is sent through connected mailboxes with tracking of opens, clicks and replies. The dialer handles calls with recording where lawful and consented, voicemail drops, and call disposition logging so outcomes are captured without manual note-writing. Social steps prompt LinkedIn actions, which the rep performs manually because automating that platform violates its terms. Coordinating all three in one workflow with one reporting view is what differentiates a sales execution platform from an email tool.

Managers can review specific segments of a call rather than listening to the whole thing, and can build libraries of good and bad examples for training. Deals progress through stages with defined exit criteria, required fields and next steps, so a forecast is based on evidence rather than on a rep's optimism. Managers review pipeline in structured sessions, and the platform surfaces deals that have stalled, that lack recent activity or that skip stages.

Analytics and reporting cover activity, engagement, conversion and pipeline metrics, with the ability to answer questions such as which sequences produce meetings, how long deals take by segment, whether call volume correlates with bookings, and whether a coaching intervention changed behaviour.

## Conversation Intelligence

Choice between them usually comes down to interface preference, existing CRM alignment, negotiation outcome and specific module strength rather than to a capability gap. HubSpot's Sales Hub offers sequences, calling, meeting scheduling, conversation intelligence and forecasting inside a suite that also covers marketing and service, at a much lower entry price, and it is the right answer for many companies below a certain size. Clari is not an execution platform but a revenue operations and forecasting system that many enterprises run alongside one. Mixmax, Yesware and Mailshake are individual-contributor tools rather than platforms. Outreach's position is the deepest and most mature enterprise sales execution platform, with the caveat that its price, implementation effort and administrative overhead make it wrong for a small team.

Implementation is a project rather than a signup, and organisations that deploy it without redesigning their process end up automating a bad process. Administrative overhead is ongoing: sequences decay, data quality drifts, and someone must own the platform. Conversation intelligence recording requires notice and consent, and the legal requirements differ by jurisdiction, with several US states requiring all-party consent for call recording; this is the buyer's responsibility, not the vendor's. Cold outreach remains regulated, and a platform that makes sending easier does not make sending lawful where consent is required.

Whatever the platform, the deciding factor is whether the organisation will define its sales process explicitly and hold people to it; a sales execution platform makes an undefined process fail faster and a defined process scale, and it cannot supply the definition.`,
  sources: [
    { label: 'Outreach website', url: 'https://www.outreach.io' },
  ],
}
