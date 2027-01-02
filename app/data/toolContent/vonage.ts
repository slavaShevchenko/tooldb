import type { ToolContent } from '~/types/toolContent'

export const vonageContent: ToolContent = {
  overview: `For a remote assistance app, start with the point where a customer requests a call. Compare a phone callback with an in-app video session. Video may help the agent see a problem, while a voice call can be easier when the customer has a weak connection.

## How Vonage works

Applications make and receive phone calls, implement IVR systems, conference multiple parties, record calls, and transcribe speech through code. Vonage handles PSTN connectivity, carrier optimization, and call quality while developers focus on application logic. The platform supports traditional telephony features alongside tools like WebRTC.

Developers build video chat, virtual consultations, collaborative video sessions, and live streaming through Vonage's infrastructure. The platform provides signaling, media routing, recording, and scaling while developers create user experiences. Vonage provides documentation, SDKs for major programming languages, code samples, and quickstart guides. The platform serves both experienced developers building custom integrations and teams wanting simpler low-code options.

New accounts receive credits for testing capabilities before financial commitment. Developers prototype features, validate implementations, and test integrations without upfront costs.`,
  sources: [
    { label: 'Vonage website', url: 'https://developer.vonage.com/en/api' },
  ],
}
