import type { ToolContent } from '~/types/toolContent'

export const mattermostContent: ToolContent = {
  overview: `An operations team can keep incident updates in a dedicated channel and assign someone to maintain the current status. Hosting the service yourself gives the team control over its environment, but the communication system also needs to survive the outages it helps coordinate.

## How Mattermost works

Organizations deploy Mattermost on their own infrastructure — on-premises servers, private cloud, or VPC environments — maintaining complete control over their communication data. Organizations can verify exactly how data is handled, modify functionality for specific needs, and contribute improvements back to the project.

Mattermost provides channels, direct messages, threaded conversations, file sharing, mentions, and emoji reactions that Slack users recognize immediately. Alert notifications, deployment updates, and incident coordination happen within Mattermost channels. Mattermost provides RESTful APIs, webhooks, and a plugin framework for building custom integrations. The plugin marketplace offers community-contributed extensions for common use cases.

Native apps for iOS, Android, Windows, Mac, and Linux deliver the complete Mattermost experience including notifications, offline support, and hardware integration. Users stay connected and productive regardless of device or location.`,
  sources: [
    { label: 'Mattermost website', url: 'https://mattermost.com' },
  ],
}
