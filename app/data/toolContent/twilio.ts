import type { ToolContent } from '~/types/toolContent'

export const twilioContent: ToolContent = {
  overview: `An appointment system can send a reminder when a visit is confirmed. Decide how to handle a rescheduled booking before connecting the sender. A message queued for yesterday’s time can create more work for the receptionist than a missed reminder.

## How Twilio works

Before Twilio, adding SMS notifications, voice calls, or video features required negotiating with telecom carriers, building infrastructure, and managing complex integrations. Twilio provides simple APIs — send SMS with one API call, initiate voice calls with another, embed video with a few lines of code.

Applications make and receive phone calls, implement IVR systems, conference multiple parties, record calls, and transcribe speech through code. Twilio handles PSTN connectivity, carrier relationships, and call quality optimization while developers focus on application logic.

Developers build video chat, virtual appointments, telemedicine consultations, and collaborative video experiences through Twilio's WebRTC-based infrastructure. The platform handles signaling, media routing, recording, and scaling while developers create user experiences. Applications implement two-factor authentication, phone verification, and identity confirmation through SMS, voice, email, and WhatsApp channels.

## Voice & Video

Applications send transactional and marketing emails through SendGrid's infrastructure, part of Twilio's communications platform. Email complements SMS, voice, and video for complete customer communication capabilities. Organizations build custom contact centers with routing logic, agent interfaces, and integrations tailored to specific needs. Flex replaces traditional contact center software with programmable infrastructure customizable through code.

The Segment integration (Twilio-owned) connects communications with customer data. Customer data from Segment activates across Twilio communication channels, enabling personalized messaging based on behavior and attributes. Developers integrate Twilio capabilities in hours rather than weeks.

Organizations pay only for communications actually sent — no monthly minimums, no reserved capacity, no long-term contracts.`,
  sources: [
    { label: 'Twilio website', url: 'https://twilio.com' },
  ],
}
