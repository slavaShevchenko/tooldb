import type { ToolContent } from '~/types/toolContent'

export const luckyorangeContent: ToolContent = {
  overview: `Repeated clicks on a delivery date may mean the control looks editable when it is only a label. A recording helps locate the confusion, while a brief survey can clarify what the visitor expected.

Use sample data to check which fields and screen contents are visible before enabling recordings on sensitive pages.

## How Lucky Orange works

The product began as a heatmapping and session recording tool and expanded over time into a small suite.

Lucky Orange's heatmaps are dynamic: they render over the live page as it exists for a given segment, so you can view clicks on a filtered product listing, on a personalised homepage or on a single-page application route and see a map that actually corresponds to what those users saw. Scroll depth maps show how far down the page attention reaches, which is the first thing to check on any long landing page. Mouse movement is tracked as a rough proxy for attention on desktop, though it says nothing about touch users.

Session recordings capture individual visits as playable replays, including scrolling, clicking, typing with sensitive fields masked, navigation and console errors. Recordings can be filtered by device, source, page, country, time on site and whether a conversion occurred, and they can be tagged and shared so a specific moment can be linked in a bug report or a design discussion.

For a checkout, a lead form or an application flow, this localises drop-off to a specific input rather than to a page, which changes what you fix. Conversion funnels define a sequence of steps and report progression and drop-off between them, and can be segmented.

## Chat and Polls

Live chat is included, with a widget that lets visitors start a conversation, agents respond from a dashboard, and chat transcripts attached to the corresponding session recording. Polls and surveys put short questions on the page at a chosen moment, typically exit-intent or post-conversion, which captures stated reasons alongside observed behaviour. Announcements allow banners for messages such as shipping delays or promotions.

Recording user sessions involves processing personal data, and in most jurisdictions it requires disclosure and, where cookies or similar storage are used, consent. Lucky Orange provides masking of input fields and options to exclude pages and elements, but the responsibility for configuration sits with the site owner. Masking password and payment fields is mandatory rather than optional. Sensitive content such as health or financial information displayed on screen needs explicit exclusion. A serious deployment should be reviewed against the applicable privacy regime, and the tool's consent-management integration should be wired up rather than left as an afterthought.

Performance overhead from recording is small but non-zero, and on a heavily instrumented site it adds to an existing budget. Mobile app analytics is out of scope; this is a web tool. Lucky Orange fits small and mid-sized ecommerce stores, agencies optimising client sites, SaaS marketing teams investigating onboarding and checkout drop-off, and anyone who wants heatmaps, recordings, chat and polls from one vendor at one price.

For a mid-sized store that wants to see why people abandon the checkout and talk to them while they are there, Lucky Orange delivers more per dollar than almost anything else in the category.`,
  sources: [
    { label: 'Lucky Orange website', url: 'https://www.luckyorange.com' },
  ],
}
