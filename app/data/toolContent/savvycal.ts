import type { ToolContent } from '~/types/toolContent'

export const savvycalContent: ToolContent = {
  overview: `A guest with several short gaps between meetings can compare a proposed time with existing events in the same view. Give invitees a clear path to book without connecting an account if they prefer to keep calendars separate.

Availability should also leave enough time to prepare and travel between appointments.

## How SavvyCal works

You create scheduling links, each with a duration, availability rules, location or video conferencing details, custom questions and confirmation behaviour. Buffers before and after events prevent back-to-back meetings. Minimum notice and scheduling windows control how soon and how far ahead people can book. Time zone handling is automatic, and the overlay makes time zone mismatches visible rather than merely computed, which is a subtle improvement.

Team features cover the situations where scheduling is not one person's problem. Round-robin links distribute bookings across a team based on availability and weighting, so no single person absorbs every meeting and load can be balanced deliberately. Group links present a team's availability under a single address.

Booking links embed into a website as an inline form rather than a redirect, which keeps a visitor on your site and preserves the experience. Links can be placed in email signatures and proposals, which is a common and effective pattern for consultative selling: a proposal that contains a link to book the kickoff removes a round of correspondence. Video conferencing integrates with Zoom, Google Meet and Microsoft Teams so meeting links generate automatically. Payment collection allows charging at booking for paid consultations. Connections to CRMs and other tools exist, and Zapier plus an API extend reach to systems without a native integration, with webhooks for event-driven reactions.

## Team Links and Routing

For an agency whose brand is a selling point, sending a client to a page that looks like a generic third-party utility is a small brand failure that happens at a moment of trust. SavvyCal's pages do not read that way, and neither does the overlay interaction.

Doodle and similar tools solve group availability polling rather than one-to-one booking. The integration ecosystem is smaller than Calendly's, so a specific CRM, marketing or analytics connection may require Zapier rather than a native link. Routing sophistication is adequate for a small team but not for a complex sales organisation with territory rules and lead scoring.

SavvyCal fits consultants, coaches and freelancers whose clients book directly with them, agencies sending proposals containing booking links, founders and small sales teams for whom the scheduling page is a brand touchpoint, small teams needing round-robin and collective scheduling without an enterprise budget, and anyone who has looked at a Calendly booking page and thought it did not represent them well.`,
  sources: [
    { label: 'SavvyCal website', url: 'https://savvycal.com' },
  ],
}
