import type { ToolContent } from '~/types/toolContent'

export const signalContent: ToolContent = {
  overview: `A family arranging a trip can keep last-minute changes in a group chat and call when plans get complicated. Keep the final itinerary somewhere everyone can retrieve it. A member joining later may need a fresh copy of the booking details.

## How Signal works

The non-profit structure aligns incentives with user privacy. The organization's mission is simply providing private communication — success means users communicate privately, not maximizing time-in-app or data collection. Users have private conversations without metadata about call duration, frequency, or participants being collected.

Users configure messages to automatically delete after specified time periods — from seconds to weeks — for both sender and recipients. Signal's sealed sender technology prevents even Signal's servers from knowing who is messaging whom — the sender's identity remains encrypted until the message reaches the recipient's device.

Signal provides applications for iOS, Android, Windows, Mac, and Linux with synchronization across devices. The phone number requirement for account creation creates privacy trade-offs. In an era of increasing surveillance, data collection, and privacy violations, Signal provides the communication tool that takes privacy seriously as a fundamental right rather than a feature to be balanced against business objectives.`,
  sources: [
    { label: 'Signal website', url: 'https://signal.org' },
  ],
}
