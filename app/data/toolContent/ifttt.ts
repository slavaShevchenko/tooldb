import type { ToolContent } from '~/types/toolContent'

export const iftttContent: ToolContent = {
  overview: `A club can use a new feed item to prompt an update in another service. Decide how to handle corrected or repeated posts before letting the automation notify everyone.

## How IFTTT works

IFTTT's core concept — "if this happens, then do that" — enables automation creation through straightforward conditional statements rather than programming. Users select triggers (this) and actions (that) from available services, creating automations called applets without writing code or understanding APIs.

IFTTT connects smart home devices from different manufacturers, enabling routines that span ecosystems — when Nest detects you're away, turn off Hue lights and lock August door. IFTTT automates social media tasks — automatically share new blog posts to Twitter, save liked tweets to spreadsheet, post Instagram photos to Facebook, tweet when RSS feed updates.

## Service Connections

IFTTT automates productivity tasks — save email attachments to Dropbox automatically, create Trello cards from starred emails, add calendar events from task apps, backup files across cloud services. IFTTT creates custom notifications for specific events — receive SMS when important email arrives, get push notification when stock reaches target price, receive alert when weather conditions change. Custom notifications cut through information overload by alerting only about what matters.

IFTTT automatically backs up data across services — save Gmail attachments to Google Drive, sync contacts between platforms, backup photos to multiple cloud services. IFTTT automations depend on third-party services maintaining APIs and IFTTT connections. When services change APIs or discontinue IFTTT support, automations break requiring recreation or alternative solutions.`,
  sources: [
    { label: 'IFTTT website', url: 'https://ifttt.ai/' },
  ],
}
