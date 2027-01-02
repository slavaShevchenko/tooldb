import type { ToolContent } from '~/types/toolContent'

export const mastodonContent: ToolContent = {
  overview: `Picking a server also means choosing administrators and moderation rules. A specialist community may suit your interests, but check how to reach its administrators if you lose access.

## How Mastodon works

Mastodon provides Twitter-like microblogging through a network of independent servers (instances) that communicate with each other, creating a distributed social ecosystem called the Fediverse where no single company controls the network, algorithms, or user data.

Users choose instances aligning with their values, interests, or communities while still connecting with users across the entire network. You can leave any instance while maintaining connections through federation. Mastodon doesn't show advertisements, track user behavior for targeting, or sell user data.

Mastodon displays posts in chronological order without algorithmic manipulation optimizing for engagement. Users see content from accounts they follow in posting order rather than algorithm-selected content designed to maximize time-on-platform. Mastodon instances communicate through the ActivityPub protocol, enabling users on different instances to follow, interact, and share content. Users gain network effects while maintaining instance choice.

## Content Moderation

Mastodon supports content warnings for sensitive topics, granular blocking and muting, and instance-level moderation policies. Users control their content consumption while instance operators moderate according to community standards. Organizations and individuals operate their own Mastodon instances for complete control over data, moderation, and customization. Companies run internal social networks, communities create topic-specific instances, and privacy-conscious users maintain personal instances.

Multiple third-party Mastodon apps for iOS and Android provide varied user experiences while connecting to the same network. Users choose apps matching their preferences rather than accepting one official app design. Users see posts from their instance's local timeline (building local community) and federated timeline (discovering content across the network).

The decentralized model requires understanding instances, federation, and choosing appropriate homes — more complex than signing up for centralized platforms. Without algorithms promoting content to broader audiences, Mastodon users rely on followers and hashtags for discovery rather than algorithmic amplification. Content creators accustomed to viral reach on centralized platforms may find Mastodon's organic discovery limiting.`,
  sources: [
    { label: 'Mastodon website', url: 'https://joinmastodon.org/servers' },
  ],
}
