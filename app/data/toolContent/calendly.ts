import type { ToolContent } from '~/types/toolContent'

export const calendlyContent: ToolContent = {
  overview: `A consulting team may split discovery calls by language or area of expertise. Decide who accepts an appointment when the preferred person is unavailable, and what the guest should see if no suitable slot remains.

Include preparation time and the calendar used for personal commitments in the availability review.

## How Calendly works

The configuration model is built around event types. An event type is a defined kind of meeting with its own duration, availability rules, location, questions, reminders and integrations: a thirty-minute discovery call, a fifteen-minute check-in, a sixty-minute workshop, a panel interview. Each has a shareable link and an embeddable form that can be placed on a website, in an email signature, inside an application or behind a button. Multiple event types can be combined into a single scheduling page so an invitee chooses the meeting type first.

General working hours define the outer window, and per-event rules refine it: minimum scheduling notice, how far in advance bookings can be made, minimum and maximum meetings per day, buffer time before and after events so meetings do not run back to back, and availability for specific dates.

Routing is the feature that moves Calendly from a personal utility to a sales and recruiting tool. Routing forms ask qualifying questions and, based on answers, send the invitee to a different person, a different team or a different event type. Round-robin scheduling distributes bookings across a team according to availability and assigned weights, which prevents one person receiving every meeting and lets a manager balance load. Team scheduling pages present a group's availability under one link.

Follow-up messages can send material after the call. Internal notifications alert colleagues when a booking is made. Text reminders are disproportionately effective at reducing no-shows compared with email alone.

## Calendar and Routing

Video conferencing covers Zoom, Microsoft Teams, Google Meet, GoToMeeting and others, with links generated automatically per event. Payment collection through Stripe, PayPal and others allows charging at the time of booking, which serves consultants, coaches and anyone selling a paid appointment. Zapier and native API access connect Calendly to arbitrary other systems, and webhook support allows real-time reaction to booking events.

Google's own appointment scheduling is built into Google Calendar for Workspace users. Acuity Scheduling (now Acuity, owned by Squarespace) is strong for service businesses that need intake forms, packages, memberships and payment flows, in health, beauty and consulting. Doodle and Let's Meet solve group availability polling rather than one-to-one booking, which is a different problem.

The interface an invitee sees is Calendly-branded unless you pay for customisation, which some businesses consider a poor reflection on their brand at a moment of first contact. Routing and round-robin depend on correctly maintained team availability, and a team that does not keep calendars accurate will produce bad bookings regardless of tooling. Deep customisation of the booking experience is limited compared with building your own scheduling flow.`,
  sources: [
    { label: 'Calendly website', url: 'https://calendly.com' },
  ],
}
