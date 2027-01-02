import type { ToolContent } from '~/types/toolContent'

export const rocketchatContent: ToolContent = {
  overview: `An organization coordinating field staff can use one conversation for a shift change and a separate area for durable procedures. Decide who maintains the latest document. Several versions attached to a busy chat can leave the next shift working from outdated instructions.

## How Rocket.Chat works

Organizations modify Rocket.Chat for specific requirements, integrate with proprietary systems, and contribute improvements back to the project. Organizations install Rocket.Chat on their own infrastructure — on-premises servers, private cloud, or managed hosting — maintaining sovereignty over communication data.

Rocket.Chat unifies customer communications from multiple channels — website live chat, email, WhatsApp, Facebook Messenger, Twitter, Telegram, and SMS — into a single agent interface. Rocket.Chat provides customizable chat widgets that organizations embed on their websites, enabling customers to initiate conversations with support agents.

Rocket.Chat provides channels, direct messages, threaded conversations, file sharing, mentions, and emoji reactions that users recognize from Slack and similar platforms. Rocket.Chat includes built-in voice and video calls through Jitsi integration, so teams can escalate from text to voice/video without switching applications. Screen sharing, group calls, and recording support common meeting needs.

Rocket.Chat provides RESTful APIs, real-time APIs, webhooks, and a plugin framework for building custom integrations. Organizations develop proprietary integrations connecting Rocket.Chat with internal systems, CRMs, helpdesks, and specialized workflows. Different organizations running separate Rocket.Chat servers can communicate through federation, enabling cross-organizational collaboration while maintaining separate infrastructure.

Rocket.Chat provides bot development frameworks using JavaScript, enabling custom bots for notifications, integrations, and automated workflows. Organizations build bots connecting Rocket.Chat with monitoring systems, CI/CD pipelines, and business applications. Native apps for iOS, Android, Windows, Mac, and Linux deliver complete Rocket.Chat experiences including notifications, offline support, and hardware integration. Users stay connected regardless of device or location.`,
  sources: [
    { label: 'Rocket.Chat website', url: 'https://rocketchat.com/' },
  ],
}
