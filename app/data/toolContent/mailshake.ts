import type { ToolContent } from '~/types/toolContent'

export const mailshakeContent: ToolContent = {
  overview: `A representative following up after a requested demo may have an email scheduled when the prospect calls instead. Record the outcome and inspect the next planned task so the buyer does not receive a reminder for a conversation that already happened.

## How Mailshake works

You compose a sequence of steps, each with its own delay, subject line and body, using personalisation fields drawn from lead data. The platform sends according to schedule, respects daily limits per connected mailbox to protect deliverability, and pauses or stops the sequence for any lead who replies, opens with interest, clicks, unsubscribes or bounces.

What distinguishes Mailshake from a pure email tool is that non-email steps live in the same cadence. A phone step creates a task for the salesperson with a click-to-call dialer and call logging. A LinkedIn step creates a task to view a profile, connect or send a message, which the person performs manually because automating LinkedIn actions violates that platform's terms and risks account restriction. Managing all three in one sequence with one reporting view is more useful than running three separate tools, and it is the reason a sales team rather than a growth engineer would choose this product.

Lead management covers lists, import from CSV or from a CRM, deduplication to prevent the same person receiving two campaigns, validation of email addresses to reduce bounces, and segmentation. Lead Catcher is the platform's built-in B2B contact database, which allows searching for prospects by industry, role, company size and location and adding them directly to a campaign without a separate data subscription.

Reporting covers the metrics that determine whether outreach works: delivery, open, click, reply and meeting-booked rates per campaign, per step and per lead, with breakdowns by segment. Step-level reporting is useful because it reveals where a sequence loses people, which informs rewriting.

## Email Cadences

Lemlist differentiates on personalisation depth including image and landing page personalisation, multichannel sequences and a proprietary warmup network, at a higher price. Mixmax and Yesware live inside Gmail and Outlook as productivity layers rather than standalone cadence platforms. Reply.io and Snov.io combine data, sending and automation at accessible prices. Mailshake's position is the simplest credible multi-channel cadence tool for a small to mid-sized sales team, with a built-in data option and a price below the enterprise platforms.

LinkedIn steps are manual by necessity, which means the cadence creates tasks rather than performing actions, and a salesperson who does not complete them gets no benefit. Cold email is regulated: unsolicited commercial email to individuals generally requires consent in the European Union and United Kingdom, while the United States permits it with mandatory accurate headers, a working unsubscribe and a physical address.

Mailshake fits small and mid-sized B2B sales teams running structured outbound, founders doing their own early prospecting, agencies and consultancies pitching services, sales development representatives who need email plus phone in one workflow, and teams that want a straightforward tool without enterprise procurement. It does not fit lead generation agencies running volume outbound for many clients, organisations needing white-label client portals or API-first infrastructure, enterprises requiring conversation intelligence, forecasting and governance, teams whose primary bottleneck is contact data quality, or businesses emailing consumers in consent-required jurisdictions.

Whatever the tool, the variables that decide results are list relevance, message specificity, follow-up persistence and lawful sending practice, and those are decisions the software cannot make for you.`,
  sources: [
    { label: 'Mailshake website', url: 'https://mailshake.com' },
  ],
}
